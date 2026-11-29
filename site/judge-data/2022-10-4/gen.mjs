import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20221014);

/** maxH: the largest height the subtask allows. Checks the promises of the statement. */
function lit(grid, maxH = 1000000, maxN = 300) {
  const n = grid.length;
  if (n < 1 || n > maxN) throw new Error(`bad n ${n}`);
  for (const row of grid) {
    if (row.length !== n) throw new Error('not a square');
    if (row.some((v) => !Number.isInteger(v) || v < 1 || v > maxH)) throw new Error('bad height');
  }
  return { input: `${n}\n${grid.map((row) => row.join(' ')).join('\n')}\n` };
}
const random = (n, lo, hi) => Array.from({ length: n }, () => Array.from({ length: n }, () => r.int(lo, hi)));
/** Low rows joined by single gaps in the high rows between them: the gentle way winds through every row. */
function winding(n, low, high) {
  return Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => {
      const wall = i % 2 === 1 && i !== n - 1 && j !== (Math.floor(i / 2) % 2 === 0 ? n - 1 : 0);
      return wall ? high : r.int(1, low);
    }));
}
/** The two answers for a grid: the smallest largest step, and the fewest steps within it. */
function solve(grid) {
  const n = grid.length;
  const steps = (limit) => {
    const dist = Array.from({ length: n }, () => Array(n).fill(-1));
    dist[0][0] = 0;
    const todo = [[0, 0]];
    for (let head = 0; head < todo.length; head++) {
      const [i, j] = todo[head];
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const a = i + di, b = j + dj;
        if (a < 0 || a >= n || b < 0 || b >= n || dist[a][b] !== -1) continue;
        if (Math.abs(grid[a][b] - grid[i][j]) > limit) continue;
        dist[a][b] = dist[i][j] + 1;
        todo.push([a, b]);
      }
    }
    return dist[n - 1][n - 1];
  };
  let lo = 0, hi = 1000000;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (steps(mid) !== -1) hi = mid;
    else lo = mid + 1;
  }
  return [lo, steps(lo)];
}
/** A random grid whose best path has to go round: more than 2(n - 1) steps. */
function detour(n, lo, hi) {
  for (let attempt = 0; attempt < 3000; attempt++) {
    const g = random(n, lo, hi);
    if (solve(g)[1] > 2 * (n - 1)) return g;
  }
  throw new Error('no detour found');
}
const small = (g) => lit(g, 10, 10);
const medium = (g) => lit(g, 1000);

// Subtask 1: n <= 10, heights up to 10.
const s1 = [
  small([[7]]),                                   // already there: 0 and 0
  small([[1, 10], [10, 1]]),
  small([[5, 5], [5, 5]]),
  small([[1, 2, 3], [10, 10, 4], [7, 6, 5]]),     // round the edge: 1, in 4 steps
  small([[1, 10, 1, 1, 1], [1, 10, 1, 10, 1], [1, 10, 1, 10, 1], [1, 10, 1, 10, 1], [1, 1, 1, 10, 1]]),   // down, up and down again: 16 steps
  small([[1, 3, 5], [3, 5, 7], [5, 7, 9]]),       // every step is 2, whichever way
  small(winding(10, 1, 10)),
  small(winding(9, 2, 10)),
  small(detour(10, 1, 10)),
  small(detour(10, 1, 10)),
  small(detour(10, 1, 6)),
  small(detour(8, 1, 10)),
  small(detour(6, 1, 10)),
  small(random(10, 1, 10)),
  small(random(10, 1, 3)),
];

// Subtask 2: heights up to 1000.
const s2 = [
  medium(detour(30, 1, 1000)),
  medium(detour(40, 1, 1000)),
  medium(winding(40, 5, 1000)),
  { params: [1, 300, 1000, 0, 0], label: 'n = 300，高度隨機' },
  { params: [2, 300, 1000, 2, 3], label: 'n = 300，平緩的路要繞過每一列' },
  { params: [3, 300, 1000, 6, 3], label: 'n = 300，平緩的路要繞過每一欄' },
  { params: [5, 300, 1000, 4, 0], label: 'n = 300，高度全部相同' },
  { params: [7, 299, 1000, 2, 1], label: 'n = 299，繞路，走道高度全部相同' },
  { params: [8, 300, 1000, 6, 40], label: 'n = 300，繞過每一欄，走道也有起伏' },
  { params: [9, 200, 1000, 2, 200], label: 'n = 200，繞過每一列，走道起伏很大' },
];

// Subtask 3.
const s3 = [
  lit([[1, 1000000], [1000000, 1]]),
  lit(detour(25, 1, 1000000)),
  lit(detour(40, 1, 1000000)),
  lit(winding(31, 100, 1000000)),
  { params: [11, 300, 1000000, 0, 0], label: 'n = 300，高度隨機' },
  { params: [12, 300, 1000000, 2, 50], label: 'n = 300，平緩的路要繞過每一列' },
  { params: [13, 300, 1000000, 6, 1000], label: 'n = 300，平緩的路要繞過每一欄' },
  { params: [15, 300, 1000000, 5, 1000], label: 'n = 300，兩塊高低差很大的平台' },
  { params: [16, 300, 1000000, 2, 400000], label: 'n = 300，繞過每一列，走道起伏很大' },
  { params: [17, 299, 1000000, 6, 7], label: 'n = 299，繞過每一欄' },
  { params: [18, 300, 1000000, 4, 0], label: 'n = 300，高度全部是 1000000' },
  { params: [19, 1, 1000000, 0, 0], label: '只有一格' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 20, tests: s2 }, { points: 60, tests: s3 }] };
