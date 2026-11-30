import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261219);
/** grid: rows of numbers; queries: [r1, c1, r2, c2] */
const lit = (grid, queries) => ({
  input: `${grid.length} ${grid[0].length} ${queries.length}\n${grid.map((row) => row.join(' ')).join('\n')}\n${queries.map((q) => q.join(' ')).join('\n')}\n`,
});
const grid = (R, C, lo, hi) => Array.from({ length: R }, () => Array.from({ length: C }, () => r.int(lo, hi)));
function queries(R, C, q) {
  return Array.from({ length: q }, () => {
    let [r1, r2, c1, c2] = [r.int(1, R), r.int(1, R), r.int(1, C), r.int(1, C)];
    if (r1 > r2) [r1, r2] = [r2, r1];
    if (c1 > c2) [c1, c2] = [c2, c1];
    return [r1, c1, r2, c2];
  });
}

// Subtask 1: R, C <= 50, q <= 50.
const g1 = grid(50, 50, 0, 1000000000);
const g2 = grid(37, 50, 0, 9);
const s1 = [
  lit([[0]], [[1, 1, 1, 1]]),
  lit([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]], [[1, 1, 2, 2], [2, 2, 3, 4], [1, 1, 3, 4], [3, 4, 3, 4], [1, 4, 3, 4], [2, 1, 2, 4]]),
  lit([[5, 5, 5, 5, 5]], [[1, 1, 1, 5], [1, 2, 1, 4], [1, 3, 1, 3]]),           // one row
  lit([[1], [2], [3], [4]], [[1, 1, 4, 1], [2, 1, 3, 1]]),                       // one column
  lit(g1, queries(50, 50, 50)),
  lit(g1, [[1, 1, 50, 50], [50, 50, 50, 50], [1, 50, 50, 50], [50, 1, 50, 50]]),
  lit(g2, queries(37, 50, 50)),
  lit(grid(50, 50, 1000000000, 1000000000), [[1, 1, 50, 50], [2, 3, 49, 48]]),
];

// Subtask 2: R, C <= 1000, q <= 100000. The answers are long, so only their digest is kept.
const s2 = [
  { params: [1, 1000, 1000, 100000, 0, 1000000000], label: '1000 × 1000，10 萬次隨機詢問', digest: true },
  { params: [2, 1000, 1000, 100000, 1, 1000000000], label: '每一格都是 10 億，總和到 10^15', digest: true },
  { params: [3, 1000, 1000, 100000, 2, 1000000000], label: '整張地圖和單一格輪流詢問', digest: true },
  { params: [4, 1000, 1000, 100000, 3, 1000000000], label: '只有一列或一行的長條', digest: true },
  { params: [5, 1, 1000, 100000, 0, 1000000000], label: '1 × 1000', digest: true },
  { params: [6, 999, 1000, 100000, 0, 9], label: '999 × 1000，數字很小', digest: true },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
