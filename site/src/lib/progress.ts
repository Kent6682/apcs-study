import { useSyncExternalStore } from 'react';
import type { LevelId, Profile } from './levels.ts';

// All progress lives in this browser's localStorage. Every access is guarded:
// storage can be missing or blocked (private windows), and the site must still
// work without it.

export interface ProblemRecord {
  best: number;
  attempts: number;
  lastAt: number;
  solvedAt?: number;
}

/**
 * A problem in the mistake notebook: it was failed, or its editorial was opened
 * before it was solved. It comes back for a redo `due` (3 days later); solving it
 * then moves it to a second redo a week later, and solving that one clears it.
 */
export interface ReviewItem {
  reason: 'failed' | 'peeked';
  due: number;
  step: 0 | 1;
  since: number;
}

/** One 程式識讀 question: how often it was answered right and wrong. */
export interface ReadingRecord {
  right: number;
  wrong: number;
  lastRight: boolean;
  lastAt: number;
}

/** A finished mock exam. */
export interface ExamRecord {
  kind: 'impl' | 'reading';
  /** 程式實作 only: the booklet. */
  level?: LevelId;
  title: string;
  at: number;
  score: number;
  max: number;
  grade: number;
}

export interface Progress {
  v: 1;
  profile?: Profile;
  lessons: Record<string, { doneAt: number }>;
  problems: Record<string, ProblemRecord>;
  reviews?: Record<string, ReviewItem>;
  reading?: Record<string, ReadingRecord>;
  exams?: ExamRecord[];
}

const DAY = 24 * 60 * 60 * 1000;
export const FIRST_REDO_DAYS = 3;
export const SECOND_REDO_DAYS = 7;

const KEY = 'apcs:progress';
const EMPTY: Progress = { v: 1, lessons: {}, problems: {} };

let cache: Progress = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const p = JSON.parse(raw);
    if (p && p.v === 1 && typeof p.lessons === 'object' && typeof p.problems === 'object') return p as Progress;
  } catch {
    /* unreadable storage: start empty */
  }
  return EMPTY;
}

function ensureLoaded(): void {
  if (!loaded && typeof window !== 'undefined') {
    cache = load();
    loaded = true;
  }
}

/** Writers start from what is stored now: another script on the page, or another tab, may have saved since. */
function fresh(): void {
  if (typeof window !== 'undefined') {
    cache = load();
    loaded = true;
  }
}

function save(next: Progress): void {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* kept in memory for this page only */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = load();
      listener();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

function getSnapshot(): Progress {
  ensureLoaded();
  return cache;
}

/** Server render and first client render both see empty progress. */
export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}

export function setProfile(profile: Profile): void {
  fresh();
  save({ ...cache, profile });
}

export function setLessonDone(id: string, done: boolean): void {
  fresh();
  const lessons = { ...cache.lessons };
  if (done) lessons[id] = { doneAt: Date.now() };
  else delete lessons[id];
  save({ ...cache, lessons });
}

export function recordSubmission(id: string, score: number): void {
  fresh();
  const prev = cache.problems[id];
  const now = Date.now();
  const rec: ProblemRecord = {
    best: Math.max(prev?.best ?? 0, score),
    attempts: (prev?.attempts ?? 0) + 1,
    lastAt: now,
    solvedAt: prev?.solvedAt ?? (score >= 100 ? now : undefined),
  };
  const reviews = { ...(cache.reviews ?? {}) };
  const item = reviews[id];
  const solvedBefore = (prev?.best ?? 0) >= 100;
  if (score < 100) {
    // A miss before the first full score, or during a redo, (re)starts the schedule.
    if (item || !solvedBefore) {
      reviews[id] = { reason: item?.reason ?? 'failed', step: 0, due: now + FIRST_REDO_DAYS * DAY, since: item?.since ?? now };
    }
  } else if (item && now >= item.due) {
    // A redo done on time: one more redo a week later, then the problem leaves the notebook.
    if (item.step === 0) reviews[id] = { ...item, step: 1, due: now + SECOND_REDO_DAYS * DAY };
    else delete reviews[id];
  }
  save({ ...cache, problems: { ...cache.problems, [id]: rec }, reviews });
}

/** The editorial of a problem that is not solved yet was opened: it goes into the notebook. */
export function markPeeked(id: string): void {
  fresh();
  if ((cache.problems[id]?.best ?? 0) >= 100) return;
  const now = Date.now();
  const item = cache.reviews?.[id];
  const reviews = { ...(cache.reviews ?? {}), [id]: { reason: 'peeked' as const, step: 0 as const, due: now + FIRST_REDO_DAYS * DAY, since: item?.since ?? now } };
  save({ ...cache, reviews });
}

export function removeReview(id: string): void {
  fresh();
  const reviews = { ...(cache.reviews ?? {}) };
  delete reviews[id];
  save({ ...cache, reviews });
}

export function recordReading(id: string, right: boolean): void {
  fresh();
  const prev = cache.reading?.[id];
  const rec: ReadingRecord = {
    right: (prev?.right ?? 0) + (right ? 1 : 0),
    wrong: (prev?.wrong ?? 0) + (right ? 0 : 1),
    lastRight: right,
    lastAt: Date.now(),
  };
  save({ ...cache, reading: { ...(cache.reading ?? {}), [id]: rec } });
}

export function recordExam(rec: ExamRecord): void {
  fresh();
  save({ ...cache, exams: [...(cache.exams ?? []), rec] });
}

// ---------- moving progress to another browser ----------

const CODE_PREFIX = 'apcs:code:';

export interface ExportFile {
  app: 'apcs-study';
  version: 1;
  exportedAt: number;
  progress: Progress;
  code: Record<string, string>;
}

/** Everything this browser keeps: progress and the saved drafts. */
export function exportAll(): ExportFile {
  fresh();
  const code: Record<string, string> = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(CODE_PREFIX)) code[k.slice(CODE_PREFIX.length)] = localStorage.getItem(k) ?? '';
    }
  } catch {
    /* drafts are optional */
  }
  return { app: 'apcs-study', version: 1, exportedAt: Date.now(), progress: cache, code };
}

/** Replaces this browser's progress (and adds the drafts) with an exported file. Throws on a file that is not ours. */
export function importAll(text: string): { lessons: number; problems: number } {
  const f = JSON.parse(text) as Partial<ExportFile>;
  const p = f?.progress;
  if (f?.app !== 'apcs-study' || !p || p.v !== 1 || typeof p.lessons !== 'object' || typeof p.problems !== 'object') {
    throw new Error('這不是本站匯出的進度檔');
  }
  for (const [id, code] of Object.entries(f.code ?? {})) {
    if (typeof code === 'string') saveCode(id, code);
  }
  save(p as Progress);
  return { lessons: Object.keys(p.lessons).length, problems: Object.keys(p.problems).length };
}

const codeKey = (id: string) => `apcs:code:${id}`;

export function loadCode(id: string): string | null {
  try {
    return localStorage.getItem(codeKey(id));
  } catch {
    return null;
  }
}

export function saveCode(id: string, code: string): void {
  try {
    localStorage.setItem(codeKey(id), code);
  } catch {
    /* not saved */
  }
}

export function clearCode(id: string): void {
  try {
    localStorage.removeItem(codeKey(id));
  } catch {
    /* nothing to clear */
  }
}
