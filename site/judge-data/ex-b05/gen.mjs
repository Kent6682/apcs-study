import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261208);
const lit = (v, ops) => ({ input: `${v.length} ${ops.length}\n${v.join(' ')}\n${ops.map(([l, rr]) => `${l} ${rr}\n`).join('')}` });
const seq = (n) => Array.from({ length: n }, (_, i) => i + 1);
const values = (n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));
function ops(n, q, maxLen = n) {
  return Array.from({ length: q }, () => {
    const len = r.int(1, maxLen);
    const l = r.int(1, n - len + 1);
    return [l, l + len - 1];
  });
}

const tests = [
  lit([42], [[1, 1]]),
  lit(seq(2), [[1, 2]]),
  lit(seq(6), [[1, 6]]),                                  // the whole row
  lit(seq(6), [[1, 1], [6, 6], [3, 3]]),                  // single numbers: nothing changes
  lit(seq(7), [[1, 3], [5, 7], [2, 6]]),
  lit(seq(10), [[1, 10], [1, 10]]),                       // twice the same: back to the start
  lit([-1000000000, 1000000000, 0, -5, 5], [[2, 5], [1, 3]]),
  lit(seq(1000), ops(1000, 1000)),
  lit(values(1000, -1000000000, 1000000000), ops(1000, 1000)),
  lit(values(1000, 1, 9), ops(1000, 1000, 3)),            // short pieces
  lit(seq(999), ops(999, 1000, 999)),
  lit(values(1000, -50, 50), Array.from({ length: 1000 }, (_, i) => [1 + (i % 500), 1000 - (i % 500)])),
  lit(seq(1), Array.from({ length: 1000 }, () => [1, 1])),
  lit(values(500, 0, 1000), ops(500, 1)),
];

export default { subtasks: [{ points: 100, tests }] };
