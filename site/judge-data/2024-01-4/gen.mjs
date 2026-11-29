import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20240114);
const lit = (a) => ({ input: `${a.length}\n${a.join(' ')}\n` });
const random = (n, lo, hi) => lit(Array.from({ length: n }, () => r.int(lo, hi)));

// Subtask 1: n <= 13. Trying every order of merging is still possible here.
const s1 = [
  lit([5]),                          // nothing to merge
  lit([7, -3]),
  lit([4, 1, 2]),
  lit([1, 1, 1, 1]),
  lit([1, 2, 4, 8]),                 // left to right: 1 + 1 + 1
  lit([8, 4, 2, 1]),
  lit([0, 0, 0, 0, 0]),
  lit([1000, -1000, 1000, -1000]),
  lit([3, -1, 2, 5, -4, 6]),
  random(13, -1000, 1000),
  random(13, 1, 1000),
  random(13, -5, 5),
  random(12, -1000, -1),
  random(10, 0, 3),
];

// Subtask 2.
const s2 = [
  random(100, -1000, 1000),
  random(100, -1000, 1000),
  random(100, 1, 1000),
  random(100, -1000, -1),
  random(100, -3, 3),
  lit(Array(100).fill(1000)),
  lit(Array.from({ length: 100 }, (_, i) => (i % 2 ? -1000 : 1000))),
  lit(Array.from({ length: 100 }, (_, i) => i - 50)),
  lit(Array.from({ length: 64 }, () => 1)),       // 64 equal numbers pair up for free
  random(99, 0, 1),
  random(57, -1000, 1000),
  lit(Array.from({ length: 100 }, (_, i) => (i < 50 ? 1000 : -1000))),
];

export default { subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
