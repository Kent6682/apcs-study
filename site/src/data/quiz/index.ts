// Every lesson quiz question, and the questions of one lesson.
import type { QuizQuestion } from '../../lib/quiz.ts';
import { QUIZ_A } from './a.ts';
import { QUIZ_B } from './b.ts';
import { QUIZ_C } from './c.ts';
import { QUIZ_D } from './d.ts';

export const QUIZ: QuizQuestion[] = [...QUIZ_A, ...QUIZ_B, ...QUIZ_C, ...QUIZ_D];

export const quizFor = (lesson: string): QuizQuestion[] => QUIZ.filter((q) => q.lesson === lesson);

/** 分級測驗: four questions a level, none of them used by the C++ quick tour. */
export const PLACEMENT: Record<'A' | 'B' | 'C' | 'D', string[]> = {
  A: ['q-a03-2', 'q-a04-3', 'q-a05-2', 'q-a07-2'],
  B: ['q-b01-3', 'q-b02-2', 'q-b04-2', 'q-b07-1'],
  C: ['q-c01-1', 'q-c02-1', 'q-c04-1', 'q-c08-1'],
  D: ['q-d01-3', 'q-d03-1', 'q-d04-1', 'q-d07-1'],
};

/** The check at the end of the C++ quick tour: the A-level ideas, written the C++ way. */
export const TOUR = ['q-a02-1', 'q-a02-2', 'q-a03-1', 'q-a03-3', 'q-a04-1', 'q-a04-2', 'q-a05-1', 'q-a06-1', 'q-a06-2', 'q-a07-1'];
