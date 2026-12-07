// Lesson-quiz questions as the browser needs them, with the code highlighted at
// build time. For pages that show a fixed set (placement test, C++ quick tour).
import { getCollection } from 'astro:content';
import type { ClientQuestion } from '../components/ReadingCard.tsx';
import { QUIZ } from '../data/quiz/index.ts';
import { highlight } from './highlight.ts';

export async function quizClient(ids: string[]): Promise<ClientQuestion[]> {
  const titles = new Map((await getCollection('lessons')).map((l) => [l.id, l.data.title]));
  return Promise.all(
    ids.map(async (id) => {
      const q = QUIZ.find((x) => x.id === id);
      if (!q) throw new Error(`no lesson-quiz question ${id}`);
      return {
        id: q.id,
        type: 'quiz',
        topic: titles.get(q.lesson) ?? '',
        prompt: q.prompt,
        codeHtml: q.code ? await highlight(q.code, 'cpp') : undefined,
        options: q.options,
        codeOptions: q.codeOptions,
        answer: q.answer,
        explain: q.explain,
      };
    }),
  );
}
