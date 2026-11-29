import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20241014);

/** routes: [start, end] pairs. */
function lit(m, p, routes) {
  for (const [s, e] of routes) if (s < 0 || s >= e || e > m) throw new Error(`bad route ${s} ${e}`);
  return { input: `${routes.length} ${m} ${p}\n${routes.map((x) => x[0]).join(' ')}\n${routes.map((x) => x[1]).join(' ')}\n` };
}

function random(n, m, p, maxLen) {
  return lit(m, p, Array.from({ length: n }, () => {
    const s = r.int(0, m - 1);
    return [s, Math.min(m, s + r.int(1, maxLen))];
  }));
}

const BIG = 1000000009;

// Subtask 1: n, m <= 100.
const s1 = [
  lit(1, 7, [[0, 1]]),
  lit(5, 7, [[1, 5]]),                                   // cannot board at 0
  lit(5, 100, [[0, 2], [0, 5], [2, 5]]),
  lit(6, 1, [[0, 3], [3, 6]]),                           // p = 1: always 0
  lit(4, 1000, [[0, 4], [0, 4], [0, 4]]),                // three identical routes: 3 ways
  lit(9, BIG, [[0, 3], [3, 6], [6, 9], [0, 6], [3, 9], [0, 9]]),   // 1 + 2 + ... : every way of cutting 0..9 at 3 and 6
  lit(10, BIG, [[0, 4], [5, 10]]),                       // a gap between 4 and 5
  lit(10, BIG, [[0, 5], [4, 10], [5, 10]]),              // boarding in the middle of a route
  random(100, 100, BIG, 100),
  random(100, 100, 97, 15),
  random(100, 100, BIG, 5),
  lit(100, BIG, Array.from({ length: 100 }, (_, i) => [i, i + 1])),   // a chain: exactly one way
  lit(100, BIG, Array.from({ length: 100 }, (_, i) => [0, i + 1])),   // all start at 0: 2^99 ways
  random(50, 80, 2, 20),
];

// Subtask 2: m <= 100000.
const s2 = [
  random(2000, 100000, BIG, 3000),
  { params: [1, 200000, 100000, BIG, 0, 60000], label: 'n = 200000，m = 100000，路線很短' },
  { params: [2, 200000, 100000, 998244353, 1, 2000], label: 'n = 200000，m = 100000，路線有長有短' },
  { params: [3, 200000, 100000, 1000000007, 2, 2], label: '每一條路線都是從 0 直達 m' },
  { params: [4, 100000, 100000, BIG, 3, 100001], label: 'n = 100000，一站接一站，只有一種搭法' },
  { params: [5, 200000, 100000, 12345, 4, 500], label: '每條路線不是從 0 出發，就是開到 m' },
  { params: [6, 200000, 99999, 2, 1, 300], label: 'p = 2' },
];

// Subtask 3.
const s3 = [
  random(3000, 1000000000, BIG, 100000000),
  { params: [11, 200000, 1000000000, BIG, 0, 150000], label: 'n = 200000，m = 10^9，路線很短' },
  { params: [12, 200000, 1000000000, BIG, 1, 5000], label: 'n = 200000，m = 10^9，路線有長有短' },
  { params: [13, 200000, 1000000000, 1000000007, 1, 200000], label: 'n = 200000，m = 10^9，停靠點很多' },
  { params: [14, 200000, 1000000000, 1, 1, 1000], label: 'p = 1' },
  { params: [15, 200000, 999999999, 999999937, 4, 1000], label: '每條路線不是從 0 出發，就是開到 m' },
  { params: [16, 200000, 1000000000, BIG, 3, 200001], label: '一站接一站，m = 10^9' },
  { params: [17, 200000, 1000000000, 1000000009, 1, 50], label: '只有 50 個停靠點，很多路線重複' },
  { params: [18, 199999, 1000000000, 777777777, 0, 30], label: '只有 30 個停靠點' },
];

export default {
  genFile: 'gen.h',
  subtasks: [
    { points: 20, tests: s1 },
    { points: 40, tests: s2 },
    { points: 40, tests: s3 },
  ],
};
