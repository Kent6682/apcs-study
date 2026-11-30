import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261204);
const lit = (k, a) => ({ input: `${a.length} ${k}\n${a.join(' ')}\n` });
const random = (n, k, lo, hi) => lit(k, Array.from({ length: n }, () => r.int(lo, hi)));
/** Random days with the single best window pushed to the very end (catches a loop that stops one window early). */
function bestAtEnd(n, k) {
  const a = Array.from({ length: n }, () => r.int(0, 500));
  for (let i = n - k; i < n; i++) a[i] = 1000;
  return lit(k, a);
}

const tests = [
  lit(1, [0]),
  lit(1, [1000]),
  lit(5, [1, 2, 3, 4, 5]),                      // k = n: only one window
  lit(1, [3, 9, 2, 9, 1]),                      // k = 1: the earliest largest day
  lit(2, [0, 0, 0, 0, 0, 0]),                   // all zero: the answer is 0 from day 1
  lit(3, [1, 1, 1, 5, 5, 5]),                   // the best window is the last one
  lit(3, [9, 9, 9, 1, 1, 9, 9, 9]),             // a tie: the earliest wins
  lit(2, [1, 5, 5, 1, 5, 5]),
  random(1000, 1, 0, 1000),
  random(1000, 7, 0, 1000),
  random(1000, 500, 0, 1000),
  random(1000, 999, 0, 1000),
  random(1000, 1000, 0, 1000),
  random(1000, 3, 0, 2),                        // many ties
  bestAtEnd(1000, 10),
  bestAtEnd(999, 1),
];

export default { subtasks: [{ points: 100, tests }] };
