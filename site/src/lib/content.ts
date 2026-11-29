import { getCollection } from 'astro:content';
import { CURRICULUM } from './curriculum.ts';
import { lessonUrl, problemUrl } from './url.ts';
import { examLabel, NEW_FORMAT_FROM } from '../data/pastExams.ts';
import { levelById } from './levels.ts';
import type { LevelId } from './levels.ts';
import type { PlanLesson, PlanProblem } from '../components/PathPlanner.tsx';
import type { ProblemRow } from '../components/ProblemTable.tsx';

/** Where a problem comes from, in words. */
export function sourceLabel(data: { kind: string; level: LevelId; exam?: string; slot?: number }): string {
  if (data.kind === 'exercise') return '課後練習';
  if (!data.exam) return '歷屆試題';
  // In the new format the booklet is part of the source: the same month has several first problems.
  const booklet = data.exam >= NEW_FORMAT_FROM ? `${levelById(data.level).booklet}` : '';
  return `${examLabel(data.exam)}${booklet}第 ${data.slot} 題`;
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
  // Old papers go in problem order; new-format months are grouped by booklet first.
  const key = (p: (typeof all)[number]) => {
    if (p.data.kind === 'exercise') return `0-${p.id}`;
    const booklet = (p.data.exam ?? '') >= NEW_FORMAT_FROM ? p.data.level : '';
    return `1-${p.data.exam}-${booklet}-${p.data.slot}`;
  };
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
