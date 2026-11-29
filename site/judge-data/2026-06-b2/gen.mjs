import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20260622);

/** The statement promises at least one R x C area without an obstacle. */
function test(grid, R, C) {
  const N = grid.length, M = grid[0].length;
  let clear = false;
  for (let i = 0; i + R <= N && !clear; i++) {
    for (let j = 0; j + C <= M && !clear; j++) {
      let ok = true;
      for (let a = i; a < i + R && ok; a++) for (let b = j; b < j + C; b++) if (grid[a][b] === -1) ok = false;
      clear = ok;
    }
  }
  if (!clear) throw new Error(`no clear ${R}x${C} area`);
  if (grid.some((row) => row.some((v) => v !== -1 && (v < 1 || v > N * M)))) throw new Error('flower id out of range');
  return { input: `${N} ${M} ${R} ${C}\n${grid.map((row) => row.join(' ')).join('\n')}\n` };
}

const lit = (R, C, ...rows) => test(rows.map((row) => row.split(' ').map(Number)), R, C);

/** kinds: how many different flowers are used; blocked: chance of an obstacle. */
function random(N, M, R, C, kinds, blocked) {
  for (;;) {
    const grid = Array.from({ length: N }, () => Array.from({ length: M }, () => (r.next() < blocked ? -1 : r.int(1, kinds))));
    try {
      return test(grid, R, C);
    } catch {
      // too many obstacles: draw again
    }
  }
}

// Subtask 1: a 1 x 1 area. Every free cell has one kind, so only the tie-break matters.
const s1 = [
  lit(1, 1, '1'),
  lit(1, 1, '-1 -1 5', '4 -1 -1', '-1 -1 -1'),          // (1, 0) and (0, 2): smaller i + j wins, not smaller i
  lit(1, 1, '-1 3', '3 3'),                             // (0, 1) and (1, 0) tie on i + j: smaller i
  lit(1, 1, '-1 -1 -1 -1', '-1 -1 -1 9', '-1 -1 9 -1', '-1 9 -1 -1'),
  random(50, 50, 1, 1, 2500, 0.9),
  random(50, 50, 1, 1, 5, 0),
  random(1, 50, 1, 1, 50, 0.8),
  random(50, 1, 1, 1, 50, 0.8),
];

// Subtask 2: no obstacles.
const s2 = [
  lit(2, 2, '1 1 1', '1 1 1', '1 1 2'),                 // only the last area has two kinds
  lit(1, 2, '1 1 2 2', '3 3 1 2', '1 2 3 3'),           // several areas with two kinds
  lit(2, 3, '1 2 3', '4 5 6'),                          // the area is the whole garden
  random(50, 50, 5, 5, 2500, 0),
  random(50, 50, 10, 10, 30, 0),
  random(50, 50, 25, 25, 2500, 0),
  random(50, 50, 3, 7, 4, 0),                           // few kinds: many areas tie
  random(50, 50, 50, 1, 20, 0),
  random(50, 50, 1, 50, 20, 0),
  random(20, 35, 4, 4, 6, 0),
];

// Subtask 3.
const s3 = [
  lit(2, 2, '1 2 -1 1 2', '3 4 1 3 4', '-1 1 2 -1 1', '5 6 7 8 9'),
  lit(2, 2, '-1 1 2', '1 2 3', '2 3 4'),                // (0, 1) and (1, 0) both have three kinds
  lit(1, 3, '1 2 3 -1 4 5 6', '7 7 7 7 7 7 7'),
  random(50, 50, 5, 5, 2500, 0.02),
  random(50, 50, 4, 4, 8, 0.05),
  random(50, 50, 2, 2, 3, 0.2),
  random(50, 50, 10, 10, 2500, 0.005),
  random(50, 50, 25, 25, 100, 0.0008),
  random(50, 50, 1, 6, 10, 0.3),
  random(50, 50, 6, 1, 10, 0.3),
  random(30, 40, 3, 3, 2, 0.1),
];

export default {
  subtasks: [
    { points: 20, tests: s1 },
    { points: 30, tests: s2 },
    { points: 50, tests: s3 },
  ],
};
