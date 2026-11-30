import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261212);
const lit = (rows) => ({ input: `${rows.length} ${rows[0].length}\n${rows.join('\n')}\n` });
/** A random maze with `percent` walls and S and G at random different places. */
function random(R, C, percent) {
  const g = Array.from({ length: R }, () => Array.from({ length: C }, () => (r.int(1, 100) <= percent ? '#' : '.')));
  const s = r.int(0, R * C - 1);
  let t;
  do t = r.int(0, R * C - 1); while (t === s);
  g[Math.floor(s / C)][s % C] = 'S';
  g[Math.floor(t / C)][t % C] = 'G';
  return lit(g.map((row) => row.join('')));
}
/** A snake through an R x C box: the only way is long. */
function snake(R, C) {
  const g = Array.from({ length: R }, (_, i) =>
    Array.from({ length: C }, (_, j) => (i % 2 === 1 && j !== ((i >> 1) % 2 === 0 ? C - 1 : 0) ? '#' : '.')));
  g[0][0] = 'S';
  g[R - 1][C - 1] = 'G';
  return lit(g.map((row) => row.join('')));
}

// Subtask 1: R, C <= 50.
const s1 = [
  lit(['SG']),
  lit(['S', 'G']),
  lit(['S#G']),                                   // no way through
  lit(['S..#', '.#..', '...G']),
  lit(['S#G', '.#.']),
  lit(['G....', '####.', 'S....']),               // around the wall
  lit(['S.........', '.........G']),
  snake(9, 9),
  snake(50, 50),
  random(50, 50, 20),
  random(50, 50, 35),
  random(50, 50, 45),
  lit(['.'.repeat(10) + 'S' + '.'.repeat(30) + 'G' + '.'.repeat(8)]),             // one row
  lit(Array.from({ length: 50 }, (_, i) => (i === 45 ? 'S' : i === 3 ? 'G' : '.'))),  // one column, going up
  random(37, 43, 30),
];

// Subtask 2: R, C <= 1000.
const s2 = [
  { params: [1, 1000, 1000, 0, 25], label: '1000 × 1000，四分之一是牆壁' },
  { params: [2, 1000, 1000, 1, 0], label: '1000 × 1000，蛇形迷宮，路很長' },
  { params: [3, 1000, 1000, 2, 0], label: '1000 × 1000，沒有牆壁' },
  { params: [4, 1000, 1000, 3, 20], label: '1000 × 1000，終點被牆圍住' },
  { params: [5, 1000, 1000, 4, 30], label: '1000 × 1000，起點和終點在隨機位置' },
  { params: [6, 999, 1000, 1, 0], label: '999 × 1000，蛇形迷宮' },
  { params: [7, 1, 1000, 2, 0], label: '1 × 1000，一直線' },
  { params: [8, 1000, 1000, 4, 40], label: '1000 × 1000，牆壁很多' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 40, tests: s1 }, { points: 60, tests: s2 }] };
