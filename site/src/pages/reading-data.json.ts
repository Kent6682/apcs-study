// The 程式識讀 question bank as the browser needs it, with the code highlighted
// at build time. The practice page and the mock exam both fetch this one file
// instead of each carrying its own copy of every question.
import type { APIRoute } from 'astro';
import type { ClientQuestion } from '../components/ReadingCard.tsx';
import { READING } from '../data/reading.ts';
import { highlight } from '../lib/highlight.ts';

export const GET: APIRoute = async () => {
  const questions: ClientQuestion[] = await Promise.all(
    READING.map(async (q) => ({
      id: q.id,
      type: q.type,
      topic: q.topic,
      prompt: q.prompt,
      codeHtml: q.code ? await highlight(q.code) : undefined,
      figure: q.figure,
      options: q.options,
      codeOptions: q.codeOptions,
      answer: q.answer,
      explain: q.explain,
    })),
  );
  return new Response(JSON.stringify(questions), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
