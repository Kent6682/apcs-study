import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261224);
const lit = (a) => ({ input: `${a.length}\n${a.join(' ')}\n` });

// Subtask 1: n <= 5000.
const s1 = [
  lit([7]),
  lit([2, 1]),
  lit([1, 2]),
  lit([2, 4, 1, 3, 5]),
  lit([6, 5, 4, 3, 2, 1]),
  lit([1, 2, 2, 3]),
  lit([3, 1, 4, 1, 5]),
  lit([5, 5, 5, 1]),                                  // three pairs with the 1, none among the 5s
  lit(Array.from({ length: 50 }, () => r.int(1, 5))),
  { params: [11, 5000, 0, 1000000000], label: 'n = 5000，隨機' },
  { params: [12, 5000, 1, 0], label: 'n = 5000，完全倒過來' },
  { params: [13, 5000, 4, 3], label: 'n = 5000，只有 1 到 3' },
];

// Subtask 2: n <= 200000.
const s2 = [
  { params: [1, 200000, 0, 1000000000], label: 'n = 200000，隨機' },
  { params: [2, 200000, 1, 0], label: 'n = 200000，完全倒過來（約 2 × 10^10 對）' },
  { params: [3, 200000, 2, 0], label: 'n = 200000，已經排好' },
  { params: [4, 200000, 3, 0], label: 'n = 200000，全部一樣' },
  { params: [5, 200000, 4, 10], label: 'n = 200000，只有 1 到 10' },
  { params: [6, 199999, 5, 0], label: 'n = 199999，前後兩半對調' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
