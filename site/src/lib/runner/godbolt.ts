import { BackendError } from './types.ts';
import type { Backend, RunResult } from './types.ts';
import { verdictFromExit } from './harness.ts';

// Compiler Explorer. `g114` is GCC 11.4, the same compiler as the exam room.
const URL = 'https://godbolt.org/api/compiler/g114/compile';

const joinLines = (lines: unknown): string =>
  Array.isArray(lines) ? lines.map((l) => (l && typeof l.text === 'string' ? l.text : '')).join('\n') : '';

// Compiler Explorer keeps about 32 KB of output and then appends this line.
const TRUNCATION_MARK = '[Truncated]';
const lastLine = (lines: unknown): string => (Array.isArray(lines) && lines.length > 0 ? String(lines[lines.length - 1]?.text ?? '') : '');

export const godbolt: Backend = {
  name: 'Compiler Explorer',
  async run(source, stdin, signal): Promise<RunResult> {
    let res: Response;
    try {
      res = await fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          source,
          options: {
            userArguments: '-O2 -std=c++17 -fdiagnostics-color=never',
            executeParameters: { args: [], stdin },
            compilerOptions: { executorRequest: true },
            filters: { execute: true },
          },
        }),
        signal,
      });
    } catch (e) {
      throw new BackendError(`Compiler Explorer 連線失敗：${(e as Error).message}`);
    }
    if (!res.ok) throw new BackendError(`Compiler Explorer 回應 ${res.status}`);
    let j: any;
    try {
      j = await res.json();
    } catch {
      throw new BackendError('Compiler Explorer 回應格式錯誤');
    }
    const build = j.buildResult ?? {};
    const compileOutput = joinLines(build.stderr).trim();
    if (!j.didExecute) {
      if (typeof build.code === 'number' && build.code !== 0) {
        return { verdict: 'CE', stdout: '', stderr: '', compileOutput, exitCode: null, backend: this.name };
      }
      throw new BackendError('Compiler Explorer 沒有執行程式');
    }
    const code = typeof j.code === 'number' ? j.code : null;
    return {
      verdict: verdictFromExit(code, j.timedOut === true),
      stdout: joinLines(j.stdout),
      stderr: joinLines(j.stderr),
      compileOutput,
      exitCode: code,
      backend: this.name,
      truncated: j.truncated === true || lastLine(j.stdout).trim() === TRUNCATION_MARK,
    };
  },
};
