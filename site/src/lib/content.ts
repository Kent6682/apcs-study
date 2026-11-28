import { getCollection } from 'astro:content';
import { CURRICULUM } from './curriculum.ts';
import { lessonUrl, problemUrl } from './url.ts';
import { examLabel } from '../data/pastExams.ts';
import type { PlanLesson, PlanProblem } from '../components/PathPlanner.tsx';
import type { ProblemRow } from '../components/ProblemTable.tsx';

/** Where a problem comes from, in words. */
export function sourceLabel(data: { kind: string; exam?: string; slot?: number }): string {
  if (data.kind === 'exercise') return '課後練習';
  return data.exam ? `${examLabel(data.exam)}第 ${data.slot} 題` : '歷屆試題';
}

/** The whole lesson plan: written lessons carry a link, planned ones do not. */
export async function planLessons(): Promise<PlanLesson[]> {
  const written = new Map((await getCollection('lessons')).map((l) => [l.id, l]));
  return CURRICULUM.map((c) => {
    const entry = written.get(c.id);
    return entry
      ? { id: c.id, level: c.level, title: entry.data.title, href: lessonUrl(c.id), minutes: entry.data.minutes }
      : { id: c.id, level: c.level, title: c.title, href: null };
  });
}

export async function sortedProblems() {
  const all = await getCollection('problems');
  const key = (p: (typeof all)[number]) => (p.data.kind === 'exercise' ? `0-${p.id}` : `1-${p.data.exam}-${p.data.slot}`);
  return all.sort((a, b) => key(a).localeCompare(key(b)));
}

export async function planProblems(): Promise<PlanProblem[]> {
  return (await sortedProblems()).map((p) => ({
    id: p.id,
    level: p.data.level,
    title: p.data.title,
    href: problemUrl(p.id),
    source: sourceLabel(p.data),
  }));
}

export async function problemRows(): Promise<ProblemRow[]> {
  return (await sortedProblems()).map((p) => ({
    id: p.id,
    title: p.data.title,
    level: p.data.level,
    kind: p.data.kind,
    source: sourceLabel(p.data),
    topics: p.data.topics,
    href: problemUrl(p.id),
  }));
}
