// Shared types for the C++ runner. Type-only syntax so Node can run these
// files directly (the test-generation script imports the same runner).

export type RunVerdict = 'OK' | 'CE' | 'RE' | 'TLE';

export interface RunResult {
  verdict: RunVerdict;
  stdout: string;
  stderr: string;
  /** Compiler diagnostics; non-empty on CE, may hold warnings otherwise. */
  compileOutput: string;
  exitCode: number | null;
  backend: string;
  /** The service cut the program's output short; stdout is incomplete. */
  truncated?: boolean;
}

/** Input produced on the compile service itself, so huge tests need no upload. */
export interface GenSpec {
  /** C++ defining `static void gen(const long long* P, std::string& out)`. */
  code: string;
  params: number[];
}

export interface RunRequest {
  code: string;
  stdin?: string;
  gen?: GenSpec;
  /** CPU seconds before the program is killed. */
  timeLimit?: number;
  /** Replace a long output by a hash plus its first part (see harness.ts). */
  digest?: boolean;
}

export interface Backend {
  name: string;
  run(source: string, stdin: string, signal: AbortSignal): Promise<RunResult>;
}

/** The service itself failed (network, overload, bad response); try another. */
export class BackendError extends Error {}
