// 程式識讀 questions. The exam booklet for C++ learners is the C booklet, so
// every snippet is plain C (it also compiles as C++, which is how the
// verification script runs it). The five types and the scope follow the
// official 評量架構 (apcs.csie.ntnu.edu.tw, checked 2026-11-30).
//
// Every question that can be checked by running code carries `verify`:
//  - mode 'output': running `program` (with `stdin`) must print options[answer] exactly
//    (after trimming), and must not print any other option;
//  - mode 'fill': `program` contains the placeholder `____`; filling it with
//    options[i] must print `expect` for i = answer and something else for every other option.
// .verify/reading-check.mjs runs them all.

export type ReadingType = 'trace' | 'fill' | 'debug' | 'perf' | 'logic';

export const READING_TYPES: Record<ReadingType, string> = {
  trace: '程式運行追蹤',
  fill: '程式填空',
  debug: '程式測試與除錯',
  perf: '程式效能分析',
  logic: '解析計算邏輯',
};

export const READING_TOPICS = [
  '資料型態與運算',
  '選擇與重複',
  '函式',
  '遞迴',
  '陣列與字串',
  '堆疊與佇列',
  '結構',
  '排序與搜尋',
] as const;

export type ReadingTopic = (typeof READING_TOPICS)[number];

export interface ReadingQuestion {
  id: string;
  type: ReadingType;
  topic: ReadingTopic;
  /** The question, in plain text. Inline code goes between backticks. */
  prompt: string;
  /** C code shown with the question. */
  code?: string;
  /** Shown under the question in a fixed-width block, e.g. the figure a program should print. */
  figure?: string;
  options: string[];
  /** The options are code: show them in a fixed-width font. */
  codeOptions?: boolean;
  /** Index of the correct option. */
  answer: number;
  explain: string;
  /**
   * In `program`, {{code}} is replaced by `code`, {{options}} by the options as a C array
   * initializer and {{count}} by the number of options.
   */
  verify?: { mode: 'output' | 'fill'; program: string; stdin?: string; expect?: string };
}

export const c = String.raw;

/** A main() around a code fragment that only needs <stdio.h> and <string.h>. */
export const MAIN = c`#include <stdio.h>
#include <string.h>
int main(void) {
{{code}}
    return 0;
}
`;

/** A main() that first declares `int n = N;` and prints `cnt` at the end. */
export const COUNT = (n: number) => c`#include <stdio.h>
int main(void) {
    int n = ${n};
{{code}}
    printf("%d\n", cnt);
    return 0;
}
`;
