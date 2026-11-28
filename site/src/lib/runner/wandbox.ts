import { BackendError } from './types.ts';
import type { Backend, RunResult } from './types.ts';
import { verdictFromExit } from './harness.ts';

const URL = 'https://wandbox.org/api/compile.json';

export const wandbox: Backend = {
  name: 'Wandbox',
  async run(source, stdin, signal): Promise<RunResult> {
    let res: Response;
    try {
      res = await fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          compiler: 'gcc-11.4.0',
          code: source,
          stdin,
          options: 'c++17',
          'compiler-option-raw': '-O2',
        }),
        signal,
      });
    } catch (e) {
      throw new BackendError(`Wandbox 連線失敗：${(e as Error).message}`);
    }
    if (!res.ok) throw new BackendError(`Wandbox 回應 ${res.status}`);
    let j: any;
    try {
      j = await res.json();
    } catch {
      throw new BackendError('Wandbox 回應格式錯誤');
    }
    const compileOutput = String(j.compiler_error ?? '').trim();
    // Wandbox reports its own sandbox failures through the compiler channel.
    if (/OCI runtime error|Resource temporarily unavailable/.test(compileOutput)) {
      throw new BackendError('Wandbox 暫時無法執行程式');
    }
    const code = /^-?\d+$/.test(String(j.status)) ? Number(j.status) : null;
    const stdout = String(j.program_output ?? '');
    const stderr = String(j.program_error ?? '');
    const failedToBuild = /(^|\n)[^\n]*\b(fatal error|error):|ld returned|undefined reference/.test(compileOutput);
    if (failedToBuild && stdout === '' && code !== 0) {
      return { verdict: 'CE', stdout: '', stderr: '', compileOutput, exitCode: null, backend: this.name };
    }
    return {
      verdict: verdictFromExit(code, /Killed|CPU time/i.test(String(j.signal ?? ''))),
      stdout,
      stderr,
      compileOutput,
      exitCode: code,
      backend: this.name,
    };
  },
};
