import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261209);
const lit = (m, a) => ({ input: `${a.length} ${m}\n${a.join(' ')}\n` });
const random = (n, m, lo, hi) => lit(m, Array.from({ length: n }, () => r.int(lo, hi)));

const tests = [
  lit(1, [1, 1]),
  lit(1, [2, 1]),                                  // a full turn: the ball stays
  lit(5, [1, 2, 3, 4]),
  lit(3, [3, 3, 3]),
  lit(10, [1000000000, 999999999, 1]),
  lit(100000, [1, 1]),
  lit(100000, [1000000000, 1000000000]),
  random(10, 1000, 1, 5),
  random(1000, 100000, 1, 10),
  random(1000, 100000, 1, 1000000000),
  random(999, 99999, 999, 1001),                   // numbers close to n
  random(1000, 100000, 1000, 1000),                // everybody starts with a full turn
  random(2, 99999, 1, 1000000000),
  random(500, 77777, 1, 3),
];

export default { subtasks: [{ points: 100, tests }] };
