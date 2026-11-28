import { useSyncExternalStore } from 'react';
import type { Profile } from './levels.ts';

// All progress lives in this browser's localStorage. Every access is guarded:
// storage can be missing or blocked (private windows), and the site must still
// work without it.

export interface ProblemRecord {
  best: number;
  attempts: number;
  lastAt: number;
  solvedAt?: number;
}

export interface Progress {
  v: 1;
  profile?: Profile;
  lessons: Record<string, { doneAt: number }>;
  problems: Record<string, ProblemRecord>;
}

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
  ensureLoaded();
  save({ ...cache, profile });
}

export function setLessonDone(id: string, done: boolean): void {
  ensureLoaded();
  const lessons = { ...cache.lessons };
  if (done) lessons[id] = { doneAt: Date.now() };
  else delete lessons[id];
  save({ ...cache, lessons });
}

export function recordSubmission(id: string, score: number): void {
  ensureLoaded();
  const prev = cache.problems[id];
  const now = Date.now();
  const rec: ProblemRecord = {
    best: Math.max(prev?.best ?? 0, score),
    attempts: (prev?.attempts ?? 0) + 1,
    lastAt: now,
    solvedAt: prev?.solvedAt ?? (score >= 100 ? now : undefined),
  };
  save({ ...cache, problems: { ...cache.problems, [id]: rec } });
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
