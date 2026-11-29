import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20190612);

/** sub: 1 (one row), 2 (n, m <= 20) or 3. Checks the promises of the statement. */
function lit(rows, sub = 2) {
  const n = rows.length, m = rows[0].length, cap = sub === 3 ? 100 : sub === 2 ? 20 : 100;
  if (n < 1 || n > cap || m < 1 || m > cap || (sub === 1 && n !== 1)) throw new Error('bad size');
  const all = rows.flat();
  if (rows.some((row) => row.length !== m) || all.some((v) => !Number.isInteger(v) || v < 0 || v >= 1000000)) throw new Error('bad value');
  if (new Set(all).size !== all.length) throw new Error('two cells with the same value');
  return { input: `${n} ${m}\n${rows.map((row) => row.join(' ')).join('\n')}\n` };
}
/**
 * The sum along the path. The answer, or what a typical mistake would print:
 *  bigger: only moves on to a larger number        corner: starts in the top left corner
 *  eight: also looks at the four diagonal cells    stuck: takes the smallest neighbour and stops when that one was visited
 */
function walk(rows, slip = '') {
  const n = rows.length, m = rows[0].length;
  let r0 = 0, c0 = 0;
  if (slip !== 'corner') for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if (rows[i][j] < rows[r0][c0]) { r0 = i; c0 = j; }
  const used = rows.map((row) => row.map(() => false));
  const dirs = slip === 'eight' ? [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]] : [[-1, 0], [1, 0], [0, -1], [0, 1]];
  let sum = 0;
  for (let i = r0, j = c0; ;) {
    used[i][j] = true;
    sum += rows[i][j];
    let best = null;
    for (const [di, dj] of dirs) {
      const a = i + di, b = j + dj;
      if (a < 0 || a >= n || b < 0 || b >= m) continue;
      if (slip !== 'stuck' && used[a][b]) continue;
      if (slip === 'bigger' && rows[a][b] < rows[i][j]) continue;
      if (best === null || rows[a][b] < rows[best[0]][best[1]]) best = [a, b];
    }
    if (best === null || used[best[0]][best[1]]) break;
    [i, j] = best;
  }
  return sum;
}
/** n * m different values below `top`, in random places. */
function grid(n, m, top) {
  const seen = new Set();
  while (seen.size < n * m) seen.add(r.int(0, top - 1));
  const all = [...seen];
  for (let i = all.length - 1; i > 0; i--) { const j = r.int(0, i); [all[i], all[j]] = [all[j], all[i]]; }
  return Array.from({ length: n }, (_, i) => all.slice(i * m, i * m + m));
}
/** A random map on which every one of the listed mistakes prints something else than the answer. */
function telling(n, m, top, slips, sub = 2) {
  for (let tries = 0; tries < 50000; tries++) {
    const g = grid(n, m, top);
    const right = walk(g);
    if (slips.every((slip) => walk(g, slip) !== right)) return lit(g, sub);
  }
  throw new Error(`no telling map for ${n} ${m} ${slips}`);
}
const ALL = ['bigger', 'corner', 'eight', 'stuck'];
const ROW = ['bigger', 'corner', 'stuck'];       // in one row the diagonals do not exist

// Subtask 1: one row.
const s1 = [
  lit([[5]], 1),
  lit([[1, 2, 3, 4, 5, 6, 7]], 1),                       // to the right end
  lit([[7, 6, 5, 4, 3, 2, 1]], 1),                       // to the left end
  lit([[4, 2, 9, 1, 7]], 1),
  lit([[9, 3, 0, 4, 8]], 1),                             // starts on 0, goes left, never comes back
  lit([[999999, 0, 999998]], 1),
  telling(1, 10, 100, ROW, 1),
  telling(1, 30, 1000, ROW, 1),
  telling(1, 100, 1000000, ROW, 1),
  telling(1, 100, 100, ROW, 1),
  telling(1, 99, 5000, ROW, 1),
  lit([Array.from({ length: 100 }, (_, i) => 999900 + i)], 1),   // the sum is still below 2^31 here
];

// Subtask 2: n, m <= 20.
const s2 = [
  lit([[1, 2, 9], [8, 3, 7], [6, 5, 4]]),
  lit([[5], [1], [3], [9]]),                             // one column
  lit([[1, 4], [2, 3]]),                                 // round the square
  telling(3, 3, 100, ALL),
  telling(4, 5, 100, ALL),
  telling(8, 8, 1000, ALL),
  telling(12, 7, 1000000, ALL),
  telling(20, 20, 1000000, ALL),
  telling(20, 20, 400, ALL),
  telling(20, 20, 5000, ALL),
  telling(2, 20, 1000, ALL),
  telling(20, 3, 1000, ALL),
];

// Subtask 3.
const s3 = [
  { params: [1, 100, 100, 0, 99], label: '100 × 100，隨機' },
  { params: [2, 100, 100, 0, 1], label: '100 × 100，數字是 0 到 9999' },
  { params: [3, 100, 100, 1, 1], label: '100 × 100，蛇形走完整張地圖，數字很大' },
  { params: [4, 100, 100, 2, 3], label: '100 × 100，直的蛇形' },
  { params: [5, 100, 100, 3, 2], label: '100 × 100，螺旋走到中間' },
  { params: [6, 100, 100, 4, 50], label: '100 × 100，隨機，數字都很大' },
  { params: [7, 99, 100, 3, 60], label: '99 × 100，螺旋' },
  { params: [8, 100, 37, 1, 99], label: '100 × 37，蛇形' },
  { params: [9, 1, 100, 1, 1], label: '1 × 100' },
  { params: [10, 100, 1, 2, 1], label: '100 × 1' },
  { params: [11, 53, 100, 0, 150], label: '53 × 100，隨機' },
  { params: [12, 100, 100, 4, 1], label: '100 × 100，數字是 989999 到 999998' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 20, tests: s2 }, { points: 60, tests: s3 }] };
