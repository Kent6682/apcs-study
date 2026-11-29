import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20241013);

/** How many cells the start can reach at all (stones block). */
function reachable(grid) {
  const M = grid.length, N = grid[0].length;
  let start;
  grid.forEach((row, i) => row.forEach((v, j) => { if (v === -2) start = [i, j]; }));
  const seen = grid.map((row) => row.map(() => false));
  const queue = [start];
  seen[start[0]][start[1]] = true;
  let count = 0;
  while (queue.length) {
    const [i, j] = queue.shift();
    count++;
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = i + di, b = j + dj;
      if (a < 0 || a >= M || b < 0 || b >= N || grid[a][b] === -1 || seen[a][b]) continue;
      seen[a][b] = true;
      queue.push([a, b]);
    }
  }
  return count;
}

/** q may be a number or a fraction (0..1] of the reachable cells. */
function lit(grid, q) {
  const most = reachable(grid);
  const want = q <= 1 ? Math.max(2, Math.round(most * q)) : q;
  if (most < 2 || want > most || want < 2) throw new Error(`bad q ${want} (reachable ${most})`);
  if (grid.flat().filter((v) => v === -2).length !== 1) throw new Error('need exactly one start');
  return { input: `${grid.length} ${grid[0].length} ${want}\n${grid.map((row) => row.join(' ')).join('\n')}\n` };
}
const rows = (...lines) => lines.map((l) => l.split(' ').map(Number));

function random(M, N, bombs, maxRadius, stone, q) {
  for (let tries = 0; tries < 200; tries++) {
    const grid = Array.from({ length: M }, () => Array.from({ length: N }, () => (r.next() < stone ? -1 : 0)));
    const free = [];
    grid.forEach((row, i) => row.forEach((v, j) => { if (v === 0) free.push([i, j]); }));
    if (free.length < bombs + 2) continue;
    for (let i = free.length - 1; i > 0; i--) {
      const j = r.int(0, i);
      [free[i], free[j]] = [free[j], free[i]];
    }
    grid[free[0][0]][free[0][1]] = -2;
    for (let b = 1; b <= bombs; b++) grid[free[b][0]][free[b][1]] = r.int(1, maxRadius);
    if (reachable(grid) >= 2) return lit(grid, q);
  }
  throw new Error('no grid found');
}

// Subtask 1: at most 100 x 100, at most 100 bombs, no stones.
const s1 = [
  lit(rows('-2 0', '0 0'), 2),                       // radius 1 is enough for 3 cells; 2 cells need 1
  lit(rows('-2 0', '0 0'), 4),
  lit(rows('-2 1 0', '0 0 0'), 4),                   // radius 1 sets off the neighbour
  lit(rows('0 0 0 0 0', '0 0 -2 0 0', '0 0 0 0 0'), 15),
  lit(rows('-2 0 0 3 0 0 3 0 0 3', '0 0 0 0 0 0 0 0 0 0'), 20),   // each bomb reaches the next one
  random(10, 10, 5, 3, 0, 0.5),
  random(100, 100, 100, 30, 0, 0.5),
  random(100, 100, 100, 30, 0, 1),
  random(100, 100, 100, 5, 0, 0.9),
  random(100, 100, 0, 1, 0, 0.3),
  random(60, 100, 100, 30, 0, 0.99),
  random(100, 100, 100, 30, 0, 0.02),
  { params: [41, 100, 100, 100, 30, 10, 1000, 3], label: '100 × 100，炸彈排成網狀，一顆引爆就全部連鎖' },
  { params: [42, 100, 100, 100, 9, 10, 700, 3], label: '100 × 100，網狀的炸彈，半徑 9' },
];

// Subtask 2: at most 200 x 200, at most 200 bombs, radius at most 20.
const s2 = [
  lit(rows('-2 0 0 0', '0 -1 0 0', '0 0 0 2'), 6),
  lit(rows('-2 -1 0 0', '0 -1 0 -1', '0 0 0 5'), 1),  // all 9 free cells; the stone wall forces the long way round
  lit(rows('-2 0 3 0 0 0', '-1 -1 -1 0 0 0'), 8),
  { params: [21, 200, 200, 200, 20, 100, 500, 0], label: '200 × 200，200 顆炸彈，一成是石頭' },
  { params: [22, 200, 200, 200, 20, 300, 900, 0], label: '200 × 200，三成是石頭' },
  { params: [23, 200, 200, 200, 20, 0, 1000, 1], label: '200 × 200，沒有石頭，要引爆全部' },
  { params: [24, 200, 200, 200, 20, 0, 800, 2], label: '200 × 200，彎彎曲曲的長走道' },
  { params: [25, 200, 200, 0, 1, 350, 1000, 0], label: '200 × 200，沒有其他炸彈' },
  { params: [26, 199, 200, 200, 3, 50, 700, 0], label: '199 × 200，炸彈半徑很小' },
  { params: [43, 200, 200, 200, 20, 14, 900, 3], label: '200 × 200，炸彈排成網狀' },
  { params: [44, 200, 200, 200, 20, 20, 500, 3], label: '200 × 200，網狀的炸彈，間隔 20' },
];

// Subtask 3.
const s3 = [
  { params: [31, 500, 500, 1500, 30, 100, 500, 0], label: '500 × 500，1500 顆炸彈，一成是石頭' },
  { params: [32, 500, 500, 1500, 30, 0, 1000, 1], label: '500 × 500，沒有石頭，要引爆全部' },
  { params: [33, 500, 500, 1500, 30, 0, 1000, 2], label: '500 × 500，長走道，要引爆全部' },
  { params: [34, 500, 500, 1500, 30, 0, 600, 2], label: '500 × 500，長走道，引爆六成' },
  { params: [35, 500, 500, 1500, 30, 380, 950, 0], label: '500 × 500，將近四成是石頭' },
  { params: [36, 500, 500, 1500, 1, 200, 800, 0], label: '500 × 500，炸彈半徑都是 1' },
  { params: [37, 500, 500, 0, 1, 300, 1000, 0], label: '500 × 500，沒有其他炸彈' },
  { params: [38, 500, 500, 1500, 30, 50, 10, 0], label: '500 × 500，只要引爆百分之一' },
  { params: [39, 500, 2, 400, 30, 0, 1000, 1], label: '500 × 2' },
  { params: [45, 500, 500, 1500, 30, 13, 1000, 3], label: '500 × 500，炸彈排成網狀，要引爆全部' },
  { params: [46, 500, 500, 1500, 30, 13, 800, 3], label: '500 × 500，炸彈排成網狀，引爆八成' },
  { params: [47, 500, 500, 1500, 30, 29, 400, 3], label: '500 × 500，網狀的炸彈，間隔 29' },
];

export default {
  genFile: 'gen.h',
  subtasks: [
    { points: 20, tests: s1 },
    { points: 40, tests: s2 },
    { points: 40, tests: s3 },
  ],
};
