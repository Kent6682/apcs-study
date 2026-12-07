// The short quiz at the end of each lesson. The questions live in
// src/data/quiz/<level>.ts; .verify/quiz-check.mjs runs every question that
// carries `verify` on the compile service, like the 程式識讀 checker does.

export interface QuizQuestion {
  /** Unique, e.g. "q-a04-1". */
  id: string;
  /** Lesson id, e.g. "a/04-loops". */
  lesson: string;
  prompt: string;
  /** C++ code shown with the question. */
  code?: string;
  options: string[];
  /** Options are code, shown in a monospace font. */
  codeOptions?: boolean;
  answer: number;
  explain: string;
  /**
   * output: the program ({{code}} is the code above, {{options}} a C array of
   *   the options, {{count}} their number) must print options[answer].
   * fill: for each option, ____ in the program becomes that option; only the
   *   answer may print `expect`.
   */
  verify?: { mode: 'output' | 'fill'; program: string; stdin?: string; expect?: string };
}

/** Code as typed: \n stays a backslash and an n. */
export const c = String.raw;

/** The usual wrapper: the code becomes the body of main. */
export const MAIN = '#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n{{code}}\n    return 0;\n}\n';

/** The code is a whole program. */
export const WHOLE = '{{code}}';

/** The 程式識讀 topic that practises the same thing as a lesson, for the "practise more" link. */
export const READING_TOPIC: Record<string, string> = {
  'a/02-variables': '資料型態與運算',
  'a/03-if': '選擇與重複',
  'a/04-loops': '選擇與重複',
  'a/05-nested-loops': '選擇與重複',
  'a/06-integer-traps': '資料型態與運算',
  'a/07-bitwise': '資料型態與運算',
  'b/01-arrays': '陣列與字串',
  'b/02-2d-arrays': '陣列與字串',
  'b/03-chars': '陣列與字串',
  'b/04-strings': '陣列與字串',
  'b/07-sort': '排序與搜尋',
  'c/01-functions': '函式',
  'c/02-recursion': '遞迴',
  'c/03-stack': '堆疊與佇列',
  'c/04-queue-bfs': '堆疊與佇列',
  'c/08-binary-search': '排序與搜尋',
};
