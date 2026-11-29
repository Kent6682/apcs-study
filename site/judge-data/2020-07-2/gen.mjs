import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20200712);

/** ops: [a, b]. Checks the promises of the statement. */
function lit(n, ops) {
  if (n < 1 || n > 20 || ops.length < 1 || ops.length > 100) throw new Error('bad n or m');
  for (const [a, b] of ops) {
    if (!Number.isInteger(a) || a < 1 || a > n) throw new Error(`bad die ${a}`);
    if (!(b === -1 || b === -2 || (Number.isInteger(b) && b >= 1 && b <= n))) throw new Error(`bad operation ${b}`);
  }
  return { input: `${n} ${ops.length}\n${ops.map((o) => o.join(' ')).join('\n')}\n` };
}
/** m random operations; swapP: chance of a swap (a die may be swapped with itself). */
function random(n, m, swapP) {
  return lit(n, Array.from({ length: m }, () => {
    const a = r.int(1, n);
    if (r.next() < swapP) return [a, r.int(1, n)];
    return [a, r.int(0, 1) ? -1 : -2];
  }));
}
const rolls = (...kinds) => lit(1, kinds.map((k) => [1, k]));

// Subtask 1: one die.
const s1 = [
  rolls(-1),                      // forwards once: 3
  rolls(-2),                      // to the right once: 5
  rolls(-1, -1),                  // twice: the bottom comes up
  rolls(-2, -2),
  rolls(-1, -1, -1),
  rolls(-1, -1, -1, -1),          // four times: back where it started
  rolls(-2, -2, -2, -2),
  rolls(-1, -2),                  // forwards, then right
  rolls(-2, -1),                  // right, then forwards: not the same
  rolls(-1, -2, -1, -2),
  rolls(-2, -1, -1, -2, -1),
  lit(1, [[1, 1]]),               // swapped with itself
  random(1, 100, 0),
  random(1, 100, 0),
  random(1, 100, 0.1),
  random(1, 37, 0),
];

// Subtask 2.
const s2 = [
  lit(2, [[1, 2]]),                               // swapping fresh dice changes nothing
  lit(2, [[1, -1], [1, 2]]),                      // the rolled die moves to place 2
  lit(2, [[1, -1], [1, 2], [1, -1]]),             // then the other one is rolled
  lit(2, [[1, -2], [1, 2], [2, -1]]),             // the die that moved keeps the way it lies
  lit(3, [[1, -1], [2, -2], [1, 3], [2, 3], [1, 2]]),
  lit(20, Array.from({ length: 20 }, (_, i) => [i + 1, i % 2 ? -1 : -2])),
  lit(20, Array.from({ length: 19 }, (_, i) => [i + 1, i + 2])),
  random(20, 100, 0.3),
  random(20, 100, 0.5),
  random(20, 100, 0.1),
  random(20, 100, 0.8),
  random(3, 100, 0.4),
  random(2, 100, 0.5),
  random(7, 100, 0.3),
  random(20, 100, 0),
  random(13, 61, 0.35),
];

export default { subtasks: [{ points: 40, tests: s1 }, { points: 60, tests: s2 }] };
