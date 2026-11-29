import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20260611);
const fmt = (areas) => ({ input: `${areas.length}\n${areas.join(' ')}\n` });
const random = (n, lo, hi) => fmt(Array.from({ length: n }, () => r.int(lo, hi)));

// Subtask 1: N = 3.
const s1 = [
  fmt([20, 21, 22]),        // just around the first boundary
  fmt([49, 50, 51]),        // just around the second boundary
  fmt([1, 1, 1]),
  fmt([1000, 1000, 1000]),
  fmt([19, 48, 999]),
  fmt([20, 49, 50]),        // the last value of each band and the first of the top band
  random(3, 1, 60),
  random(3, 1, 1000),
];

// Subtask 2.
const s2 = [
  fmt([35]),
  fmt([20, 21, 49, 50, 20, 21, 49, 50]),
  random(100, 1, 1000),
  random(100, 15, 55),      // most values sit near the boundaries
  random(100, 1, 20),
  random(100, 21, 49),
  fmt(Array(100).fill(1000)),
  fmt(Array.from({ length: 100 }, (_, i) => i + 1)),   // 1..100 once each
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
