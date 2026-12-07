// Every lesson-quiz question as the browser needs it (code highlighted at build
// time), for the daily review and the placement test. A lesson page carries
// only its own questions.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import type { ClientQuestion } from '../components/ReadingCard.tsx';
import { QUIZ } from '../data/quiz/index.ts';
import { highlight } from '../lib/highlight.ts';
import { lessonUrl } from '../lib/url.ts';

export interface QuizClientQuestion extends ClientQuestion {
  lesson: string;
  lessonHref: string;
  level: string;
}

export const GET: APIRoute = async () => {
  const lessons = new Map((await getCollection('lessons')).map((l) => [l.id, l]));
  const questions: QuizClientQuestion[] = await Promise.all(
    QUIZ.map(async (q) => {
      const l = lessons.get(q.lesson);
      return {
        id: q.id,
        type: 'quiz',
        topic: l?.data.title ?? q.lesson,
        prompt: q.prompt,
        codeHtml: q.code ? await highlight(q.code, 'cpp') : undefined,
        options: q.options,
        codeOptions: q.codeOptions,
        answer: q.answer,
        explain: q.explain,
        lesson: q.lesson,
        lessonHref: lessonUrl(q.lesson),
        level: l?.data.level ?? q.lesson[0].toUpperCase(),
      };
    }),
  );
  return new Response(JSON.stringify(questions), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
