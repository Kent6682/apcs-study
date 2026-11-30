import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261218);
const lit = (a, b) => ({ input: `${a.length} ${b.length}\n${a.join(' ')}\n${b.join(' ')}\n` });
const arr = (n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));

// Subtask 1: n, m <= 8.
const s1 = [
  lit([1], [1]),
  lit([2], [1]),
  lit([1, 2, 3], [1, 1]),
  lit([5, 10, 2, 8], [9, 1, 3, 4]),
  lit([3, 3, 3], [3, 3, 3, 3, 3]),
  lit([1, 2], [3]),                              // one cookie, two children
  lit([4, 1], [1, 4]),                           // the big cookie must not go to the small eater first
  lit(arr(8, 1, 10), arr(8, 1, 10)),
  lit(arr(8, 1, 5), arr(3, 1, 10)),
  lit(arr(2, 5, 9), arr(8, 1, 9)),
];

// Subtask 2: n, m <= 200000.
const s2 = [
  { params: [1, 200000, 200000, 0, 1000000000], label: 'n = m = 200000，隨機' },
  { params: [2, 200000, 200000, 1, 1000000000], label: '每塊餅乾都比每個人的食量小' },
  { params: [3, 200000, 150000, 2, 1000000000], label: '餅乾都很大，餅乾比人少' },
  { params: [4, 100000, 200000, 3, 1000000000], label: '餅乾大多差一點點' },
  { params: [5, 200000, 200000, 4, 777], label: '食量和餅乾全部一樣大' },
  { params: [6, 200000, 199999, 0, 1000], label: '數值範圍小，很多一樣的數' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
