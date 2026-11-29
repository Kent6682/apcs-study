import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20260341);

/** points: [d, h] pairs in input order. */
const lit = (k, points) => ({ input: `${points.length} ${k}\n${points.map((p) => p[0]).join(' ')}\n${points.map((p) => p[1]).join(' ')}\n` });

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** n points with distinct positions up to dmax and heights up to hmax. */
function random(n, k, dmax, hmax) {
  const used = new Set();
  while (used.size < n) used.add(r.int(1, dmax));
  return lit(k, shuffle([...used].map((d) => [d, r.int(1, hmax)])));
}

// Subtask 1: n <= 1000, positions and heights <= 1000.
const s1 = [
  lit(1, [[5, 5]]),                                         // a single point
  lit(1, [[1, 1], [2, 1000]]),                              // one steep climb
  lit(2, [[1, 1], [2, 1000]]),
  lit(2, [[10, 3], [1, 3], [5, 3], [8, 3]]),                // flat: only distances count
  lit(2, [[1, 9], [2, 1], [3, 9], [4, 1], [5, 9]]),         // up and down
  lit(3, [[4, 2], [1, 8], [3, 8], [2, 2], [5, 8], [6, 2]]), // sorting changes everything
  random(10, 3, 30, 20),
  random(1000, 1, 1000, 1000),
  random(1000, 1000, 1000, 1000),
  random(1000, 2, 1000, 1000),
  random(1000, 30, 1000, 1000),
  random(1000, 500, 1000, 1),
  random(999, 7, 1000, 1000),
];

// Subtask 2.
const s2 = [
  random(2000, 40, 1000000000, 1000000000),
  { params: [1, 100000, 1, 10000, 1000000000, 0], label: 'n = 100000，只有一條步道' },
  { params: [2, 100000, 100000, 10000, 1000000000, 0], label: 'n = 100000，k = n' },
  { params: [3, 100000, 2, 10000, 1000000000, 0], label: 'n = 100000，k = 2' },
  { params: [4, 100000, 317, 10000, 1000000000, 0], label: 'n = 100000，k = 317' },
  { params: [5, 100000, 50000, 10000, 1000000000, 1], label: 'n = 100000，高度一高一低交錯' },
  { params: [6, 100000, 1000, 10000, 1000000000, 1], label: 'n = 100000，k = 1000，高度一高一低交錯' },
  { params: [7, 100000, 99, 10000, 777, 2], label: 'n = 100000，高度都一樣' },
  { params: [8, 100000, 12, 10000, 1000000000, 3], label: 'n = 100000，一路下坡' },
  { params: [9, 100000, 99999, 10000, 1000000000, 0], label: 'n = 100000，k = n − 1' },
  { params: [10, 99991, 5000, 3, 5, 0], label: 'n = 99991，位置很密、高度很小' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
