import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261221);
const lit = (a) => ({ input: `${a.length}\n${a.join(' ')}\n` });
const random = (n, lo, hi) => lit(Array.from({ length: n }, () => r.int(lo, hi)));

// Subtask 1: n <= 5000.
const s1 = [
  lit([42]),
  lit([3, 1, 4, 1, 5, 9]),
  lit([5, 5, 5, 5, 5]),
  lit([2, 2, 3, 1, 4, 0, 5]),
  lit([10, 9, 2, 5, 3, 7, 101, 18]),
  lit([1, 2, 3, 4, 5]),
  lit([5, 4, 3, 2, 1]),
  lit([-1000000000, 1000000000]),
  random(5000, -1000000000, 1000000000),
  random(5000, 1, 10),                               // many repeats: equal numbers do not count
  { params: [11, 5000, 4, 100], label: 'n = 5000，鋸齒狀上升' },
];

// Subtask 2: n <= 200000.
const s2 = [
  { params: [1, 200000, 0, 1000000000], label: 'n = 200000，隨機' },
  { params: [2, 200000, 1, 0], label: 'n = 200000，嚴格遞增' },
  { params: [3, 200000, 2, 0], label: 'n = 200000，嚴格遞減' },
  { params: [4, 200000, 3, 0], label: 'n = 200000，全部一樣' },
  { params: [5, 200000, 4, 1000], label: 'n = 200000，鋸齒狀上升' },
  { params: [6, 199999, 5, 50], label: 'n = 199999，數字只有 1 到 50' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 40, tests: s1 }, { points: 60, tests: s2 }] };
