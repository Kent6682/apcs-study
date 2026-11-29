import { runCpp } from './runner/index.ts';
import type { RunResult } from './runner/index.ts';

export interface TestCase {
  /** Literal stdin, or… */
  input?: string;
  /** …parameters for the problem's generator (large tests). */
  params?: number[];
  /** Shown to the learner instead of the raw input when it is generated. */
  label?: string;
  /** The answer is long: `output` holds its digest, and the run must use digest mode. */
  digest?: boolean;
  output: string;
}

export interface TestFile {
  /** C++ generator shared by every `params` test of this problem. */
  genCode?: string;
  subtasks: { points: number; tests: TestCase[] }[];
}

export type TestVerdict = 'AC' | 'WA' | 'RE' | 'TLE' | 'CE';

export interface TestOutcome {
  subtask: number;
  index: number;
  verdict: TestVerdict;
  run: RunResult;
}

export interface JudgeSummary {
  outcomes: TestOutcome[];
  /** Points earned per subtask, same order as the test file. */
  subtaskScores: number[];
  score: number;
  compileError?: string;
}

/** Trailing spaces on a line and blank lines at the end never matter. */
export function normalizeOutput(s: string): string {
  const lines = s.replace(/\r\n?/g, '\n').split('\n').map((l) => l.trimEnd());
  while (lines.length > 0 && lines[lines.length - 1] === '') lines.pop();
  return lines.join('\n');
}

export const sameOutput = (a: string, b: string): boolean => normalizeOutput(a) === normalizeOutput(b);

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function judge(
  code: string,
  file: TestFile,
  opts: { timeLimit: number; onProgress?: (done: TestOutcome[], total: number) => void; pauseMs?: number },
): Promise<JudgeSummary> {
  const total = file.subtasks.reduce((n, s) => n + s.tests.length, 0);
  const outcomes: TestOutcome[] = [];
  let compileError: string | undefined;

  outer: for (let s = 0; s < file.subtasks.length; s++) {
    const tests = file.subtasks[s].tests;
    for (let i = 0; i < tests.length; i++) {
      const t = tests[i];
      // The services are free and shared, so tests go one at a time.
      if (outcomes.length > 0) await sleep(opts.pauseMs ?? 250);
      const run = await runCpp({
        code,
        stdin: t.input,
        gen: t.params && file.genCode ? { code: file.genCode, params: t.params } : undefined,
        timeLimit: opts.timeLimit,
        digest: t.digest === true,
      });
      if (run.verdict === 'CE') {
        compileError = run.compileOutput;
        break outer;
      }
      // Every expected output fits within the service's output limit, so a
      // program whose output was cut short has printed too much.
      const correct = !run.truncated && sameOutput(run.stdout, t.output);
      const verdict: TestVerdict = run.verdict === 'OK' ? (correct ? 'AC' : 'WA') : run.verdict;
      outcomes.push({ subtask: s, index: i, verdict, run });
      opts.onProgress?.([...outcomes], total);
    }
  }

  const subtaskScores = file.subtasks.map((sub, s) => {
    if (compileError !== undefined || sub.tests.length === 0) return 0;
    const passed = outcomes.filter((o) => o.subtask === s && o.verdict === 'AC').length;
    return Math.floor((sub.points * passed) / sub.tests.length);
  });
  return { outcomes, subtaskScores, score: subtaskScores.reduce((a, b) => a + b, 0), compileError };
}
