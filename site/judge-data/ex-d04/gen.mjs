import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261220);
const lit = (g) => ({ input: `${g.length} ${g[0].length}\n${g.map((row) => row.join(' ')).join('\n')}\n` });
const grid = (R, C, lo, hi) => Array.from({ length: R }, () => Array.from({ length: C }, () => r.int(lo, hi)));

// Subtask 1: R, C <= 10.
const s1 = [
  lit([[5]]),
  lit([[1, 3, 1], [1, 5, 1], [4, 2, 1]]),
  lit([[5, 1, 2, 3]]),
  lit([[2], [7], [1], [8]]),
  lit([[1, 9, 9], [1, 9, 9], [1, 1, 1]]),              // down first, then right
  lit([[1, 1, 1], [9, 9, 1], [9, 9, 1]]),              // right first, then down
  lit(grid(10, 10, 1, 1000000000)),
  lit(grid(10, 10, 1, 9)),
  lit(grid(7, 10, 1, 100)),
  lit(grid(10, 1, 1, 1000000000)),
];

// Subtask 2: R, C <= 1000.
const s2 = [
  { params: [1, 1000, 1000, 0, 1000000000], label: '1000 × 1000，隨機' },
  { params: [2, 1000, 1000, 1, 1000000000], label: '每一格都是 10 億（答案超過 int）' },
  { params: [3, 1000, 1000, 2, 1000000000], label: '一條斜斜往下的便宜路線' },
  { params: [4, 1000, 1000, 3, 1000000000], label: '便宜的格子在最上面一列和最右邊一行' },
  { params: [5, 1000, 1, 0, 1000000000], label: '1000 × 1' },
  { params: [6, 999, 1000, 0, 9], label: '999 × 1000，數字很小' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
