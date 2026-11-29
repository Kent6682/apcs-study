import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20241012);

const DR = [0, 1, 0, -1];
const DC = [1, 0, -1, 0];

/** Same walk as the reference solution. Returns null if the robot ever has nowhere to go. */
function walk(grid, k, r0, c0) {
  const g = grid.map((row) => [...row]);
  const M = g.length, N = g[0].length;
  let row = r0, col = c0, d = 0, score = 0, picked = 0;
  const blocked = (dir) => {
    const nr = row + DR[dir], nc = col + DC[dir];
    return nr < 0 || nr >= M || nc < 0 || nc >= N || g[nr][nc] === -1;
  };
  while (g[row][col] !== 0) {
    score += g[row][col];
    g[row][col]--;
    picked++;
    if (score % k === 0) d = (d + 1) % 4;
    let turns = 0;
    while (blocked(d) && turns < 4) {
      d = (d + 1) % 4;
      turns++;
    }
    if (turns === 4) return null;
    row += DR[d];
    col += DC[d];
  }
  return picked;
}

function lit(k, r0, c0, grid) {
  if (grid[r0][c0] === -1) throw new Error('robot starts on a wall');
  if (walk(grid, k, r0, c0) === null) throw new Error('robot gets boxed in');
  return { input: `${grid.length} ${grid[0].length} ${k} ${r0} ${c0}\n${grid.map((row) => row.join(' ')).join('\n')}\n` };
}
const rows = (...lines) => lines.map((l) => l.split(' ').map(Number));

/** want(picked) lets a test ask for a long or a short walk. */
function random(M, N, k, wall, maxGem, zero, want = () => true) {
  for (let tries = 0; tries < 5000; tries++) {
    const grid = Array.from({ length: M }, () => Array.from({ length: N }, () => (r.next() < wall ? -1 : r.next() < zero ? 0 : r.int(1, maxGem))));
    const r0 = r.int(0, M - 1), c0 = r.int(0, N - 1);
    if (grid[r0][c0] === -1) continue;
    const picked = walk(grid, k, r0, c0);
    if (picked !== null && want(picked)) return lit(k, r0, c0, grid);
  }
  throw new Error(`no test found for ${M}x${N}`);
}

// Subtask 1: one row.
const s1 = [
  lit(3, 0, 0, rows('0 5')),                   // starts on an empty cell: picks nothing
  lit(7, 0, 0, rows('1 0')),                   // one gem, then an empty cell
  lit(1, 0, 1, rows('2 2 2')),                 // k = 1: turns after every gem
  lit(2, 0, 0, rows('3 1 0 2 4')),
  lit(4, 0, 3, rows('2 -1 1 3 1 2 1')),        // a wall in the row
  lit(20, 0, 2, rows('5 5 5 5 5')),            // bounces between the two ends
  random(1, 100, 7, 0, 100, 0.02, (p) => p >= 50),
  random(1, 100, 3, 0.05, 9, 0.05, (p) => p >= 20),
  random(1, 100, 20, 0, 100, 0, (p) => p >= 150),
  random(1, 50, 2, 0.1, 30, 0.1, (p) => p >= 10),
  random(1, 100, 1, 0, 100, 0.01, (p) => p >= 30),
  random(1, 2, 5, 0, 100, 0),
];

// Subtask 2.
const s2 = [
  lit(5, 1, 1, rows('1 2 1', '0 4 -1', '2 1 3')),
  lit(4, 0, 0, rows('1 1', '1 1')),            // goes round a 2 x 2 square
  lit(2, 1, 1, rows('-1 3 -1', '3 3 3', '-1 3 -1')),   // a plus shape
  lit(6, 2, 0, rows('2 2 2 2', '2 -1 -1 2', '2 2 2 2')),   // a ring round two walls
  random(5, 5, 3, 0.15, 5, 0.1, (p) => p >= 8),
  random(10, 10, 4, 0.1, 9, 0.05, (p) => p >= 30),
  random(100, 100, 7, 0.05, 100, 0.001, (p) => p >= 150),
  random(100, 100, 20, 0, 100, 0, (p) => p >= 200),
  random(100, 100, 2, 0.2, 20, 0.02, (p) => p >= 60),
  random(100, 100, 13, 0.3, 50, 0.01, (p) => p >= 60),
  random(100, 2, 5, 0.05, 100, 0.01, (p) => p >= 40),
  random(2, 100, 5, 0.05, 100, 0.01, (p) => p >= 40),
  random(60, 80, 1, 0.1, 10, 0.02, (p) => p >= 30),
  random(100, 100, 11, 0.02, 3, 0.2, (p) => p >= 30),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
