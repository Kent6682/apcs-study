import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20201013);

/** limit 1: m = 1 and n <= 100; limit 2: n <= 100. Checks the promises of the statement. */
function lit(grid, limit = 3) {
  const m = grid.length, n = grid[0].length;
  if (m < 1 || m > 50 || n < 1 || n > (limit < 3 ? 100 : 10000)) throw new Error('bad m or n');
  if (limit === 1 && m !== 1) throw new Error('m must be 1 here');
  for (const row of grid) if (row.length !== n || row.some((v) => !Number.isInteger(v) || v < -100 || v > 100)) throw new Error('bad cell');
  return { input: `${m} ${n}\n${grid.map((row) => row.join(' ')).join('\n')}\n` };
}
const random = (m, n, lo, hi) => Array.from({ length: m }, () => Array.from({ length: n }, () => r.int(lo, hi)));
/** Small losses with a few big gains: long walks along a row pay off. */
const sparse = (m, n) => Array.from({ length: m }, () => Array.from({ length: n }, () => (r.int(0, 9) === 0 ? r.int(50, 100) : -r.int(1, 4))));
/** The most experience; restart: a mistake that may drop everything above whenever it is below 0. */
function most(grid, restart = false) {
  const n = grid[0].length;
  let best = Array(n).fill(0);
  for (const row of grid) {
    const left = Array(n), right = Array(n);
    for (let j = 0; j < n; j++) { let come = restart ? Math.max(best[j], 0) : best[j]; if (j > 0) come = Math.max(come, left[j - 1]); left[j] = come + row[j]; }
    for (let j = n - 1; j >= 0; j--) { let come = restart ? Math.max(best[j], 0) : best[j]; if (j < n - 1) come = Math.max(come, right[j + 1]); right[j] = come + row[j]; }
    best = best.map((_, j) => Math.max(left[j], right[j]));
  }
  return Math.max(...best);
}
/** A grid made by `make` on which dropping a negative start gives a wrong answer. */
function telling(make) {
  for (let tries = 0; tries < 2000; tries++) {
    const g = make();
    if (most(g) !== most(g, true)) return lit(g, 2);
  }
  throw new Error('no telling grid');
}
/** Rows that cost first, then rows that pay. */
const costThenPay = (m, n, paying) => Array.from({ length: m }, (_, i) => Array.from({ length: n }, () => (i < m - paying ? r.int(-100, -1) : r.int(-20, 100))));
const A = (g) => lit(g, 1);
const B = (g) => lit(g, 2);

// Subtask 1: one row, n <= 100.
const s1 = [
  A([[5]]),
  A([[-5]]),                               // one cell, and it has to be taken
  A([[-3, -1, -2]]),                       // the least bad single cell
  A([[2, -1, 2]]),                         // worth walking through the loss
  A([[2, -3, 2]]),                         // not worth it
  A([[4, -1, -1, 4, -9, 5]]),
  A([Array(100).fill(100)]),
  A([Array(100).fill(-100)]),
  A(random(1, 100, -100, 100)),
  A(random(1, 100, -100, 100)),
  A(random(1, 100, -100, 20)),
  A(random(1, 100, -5, 5)),
  A(sparse(1, 100)),
  A(random(1, 57, -100, 100)),
];

// Subtask 2: n <= 100.
const s2 = [
  B([[1], [2], [3]]),                      // one column: straight down
  B([[-1], [-2], [-3]]),
  B([[1, 2], [3, 4]]),                     // every cell: 1, 2 down to 4, then 3
  B([[5, -9, 5], [-9, -9, 1]]),            // start on the right: 5 + 1
  B([[1, 1, 1], [-9, -9, 1], [1, 1, 1]]),  // along the top, down the right side, back along the bottom
  B([[1, 1, 1], [1, -9, -9], [1, 1, 1]]),
  B([[-5, -5, -5], [-5, -5, -5]]),         // two cells at least: -10
  B(random(50, 100, -100, 100)),
  B(random(50, 100, -100, 100)),
  B(random(50, 100, -100, 10)),
  B(random(50, 100, -3, 3)),
  B(sparse(50, 100)),
  B(random(50, 100, 1, 100)),              // every cell is worth taking
  B(random(50, 100, -100, -1)),            // every cell costs: one cell in each row
  B(random(2, 100, -100, 100)),
  B(random(50, 2, -100, 100)),
  B(random(13, 37, -20, 20)),
  telling(() => costThenPay(50, 100, 1)),  // the rows on top cost, but the way down has to go through them
  telling(() => costThenPay(30, 60, 10)),
  telling(() => random(50, 100, -100, 5)),
  telling(() => random(20, 40, -30, 2)),
];

// Subtask 3.
const s3 = [
  lit(random(3, 2000, -100, 100)),
  { params: [1, 50, 10000, 0, -100, 100], label: 'm = 50，n = 10000，隨機' },
  { params: [2, 50, 10000, 0, 1, 100], label: 'm = 50，n = 10000，全部是正的' },
  { params: [3, 50, 10000, 0, -100, -1], label: 'm = 50，n = 10000，全部是負的' },
  { params: [4, 50, 10000, 1, -3, 100], label: 'm = 50，n = 10000，小扣分裡夾著少數大加分' },
  { params: [5, 50, 10000, 2, -100, 100], label: 'm = 50，n = 10000，正負交錯' },
  { params: [6, 50, 10000, 3, -100, 100], label: 'm = 50，n = 10000，每一列有一半是正的，左右輪流' },
  { params: [7, 1, 10000, 0, -100, 100], label: 'm = 1，n = 10000' },
  { params: [8, 50, 10000, 0, -2, 2], label: 'm = 50，n = 10000，數字很小' },
  { params: [9, 49, 9999, 0, -100, 30], label: 'm = 49，n = 9999，大多是負的' },
  { params: [10, 50, 10000, 0, -100, 3], label: 'm = 50，n = 10000，幾乎都是負的' },
  { params: [11, 50, 10000, 0, -50, 1], label: 'm = 50，n = 10000，幾乎都是負的，數字較小' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 30, tests: s2 }, { points: 50, tests: s3 }] };
