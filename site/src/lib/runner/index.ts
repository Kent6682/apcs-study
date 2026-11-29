import { BackendError } from './types.ts';
import type { Backend, RunRequest, RunResult } from './types.ts';
import { wrapSource } from './harness.ts';
import { godbolt } from './godbolt.ts';
import { wandbox } from './wandbox.ts';

export type { RunRequest, RunResult, RunVerdict, GenSpec } from './types.ts';
export { BackendError } from './types.ts';
export { describeExit } from './harness.ts';

// Compiler Explorer first: in live tests it answered in a few seconds, while
// Wandbox sometimes took close to a minute or failed outright.
const backends: Backend[] = [godbolt, wandbox];
const REQUEST_TIMEOUT_MS = 40_000;

// A backend that just failed is skipped for a while instead of being retried
// on every test case.
const coolingUntil = new Map<string, number>();
const COOL_MS = 60_000;

/** Exposed so tests can simulate an outage of one service. */
export function markBackendDown(name: string, ms = COOL_MS): void {
  coolingUntil.set(name, Date.now() + ms);
}

export async function runCpp(req: RunRequest): Promise<RunResult> {
  const source = wrapSource(req.code, req.timeLimit ?? 1, req.gen, req.digest === true);
  const stdin = req.gen ? '' : (req.stdin ?? '');
  const now = Date.now();
  const ready = backends.filter((b) => (coolingUntil.get(b.name) ?? 0) <= now);
  const order = ready.length > 0 ? ready : backends;
  const errors: string[] = [];
  for (const backend of order) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), REQUEST_TIMEOUT_MS);
    try {
      return await backend.run(source, stdin, ctl.signal);
    } catch (e) {
      if (!(e instanceof BackendError)) throw e;
      errors.push(ctl.signal.aborted ? `${backend.name} 超過 ${REQUEST_TIMEOUT_MS / 1000} 秒沒有回應` : e.message);
      coolingUntil.set(backend.name, Date.now() + COOL_MS);
    } finally {
      clearTimeout(timer);
    }
  }
  throw new BackendError(errors.join('；'));
}
