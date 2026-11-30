import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261215);
const lit = (k, L) => ({ input: `${L.length} ${k}\n${L.join(' ')}\n` });
const random = (n, k, lo, hi) => lit(k, Array.from({ length: n }, () => r.int(lo, hi)));

// Subtask 1: n <= 100, lengths <= 1000.
const s1 = [
  lit(1, [1]),
  lit(2, [1]),                                       // cannot: 0
  lit(1, [1000]),
  lit(11, [802, 743, 457, 539]),
  lit(10, [1, 2, 3]),
  lit(3, [10, 10, 10]),                              // exactly one piece from each
  lit(4, [10, 10, 10]),                              // one more piece: the length halves
  lit(7, [5, 9, 13]),
  random(100, 1, 1, 1000),                           // k = 1: the longest ribbon
  random(100, 100, 1, 1000),
  random(100, 5000, 1, 1000),
  random(100, 60000, 1, 1000),                       // more than the total length: 0
  random(57, 333, 100, 1000),
];

// Subtask 2: n <= 200000, lengths <= 10^9.
const s2 = [
  { params: [1, 200000, 1000000000, 0, 1000000000], label: 'n = 200000，要剪 10 億段' },
  { params: [2, 200000, 1, 0, 1000000000], label: 'n = 200000，只要 1 段' },
  { params: [3, 200000, 200000, 1, 1000000000], label: 'n = 200000，每條都是 10 億，剛好每條一段' },
  { params: [4, 200000, 200001, 1, 1000000000], label: 'n = 200000，每條都是 10 億，多要一段' },
  { params: [5, 200000, 1000000000, 2, 1000000000], label: 'n = 200000，一條很長，其他都是 1' },
  { params: [6, 200000, 1000000000, 0, 1000], label: 'n = 200000，緞帶都很短，剪不出來' },
  { params: [7, 199999, 123456789, 0, 1000000000], label: 'n = 199999，隨機' },
  { params: [8, 200000, 7, 0, 1000000000], label: 'n = 200000，只要 7 段' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
