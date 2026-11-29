import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261122);

const fmt = (rows) => `${rows.length} ${rows[0].length}\n${rows.map((row) => row.join(' ')).join('\n')}\n`;
const lit = (...lines) => ({ input: fmt(lines.map((l) => l.split(' ').map(Number))) });

/** Random board; black and white are the chances of each colour. At least one cell stays empty. */
function random(R, C, black, white) {
  const rows = Array.from({ length: R }, () =>
    Array.from({ length: C }, () => {
      const x = r.next();
      return x < black ? 1 : x < black + white ? 2 : 0;
    }),
  );
  if (rows.every((row) => row.every((v) => v !== 0))) rows[r.int(0, R - 1)][r.int(0, C - 1)] = 0;
  return { input: fmt(rows) };
}

/** A full board with exactly one empty cell. */
function oneGap(R, C, black) {
  const rows = Array.from({ length: R }, () => Array.from({ length: C }, () => (r.next() < black ? 1 : 2)));
  rows[r.int(0, R - 1)][r.int(0, C - 1)] = 0;
  return { input: fmt(rows) };
}

const row = (C, f) => ({ input: fmt([Array.from({ length: C }, (_, i) => f(i))]) });

// Subtask 1: a single row.
const s1 = [
  lit('0'),
  row(50, () => 0),                       // nothing on the board
  row(50, (i) => (i === 24 ? 0 : 1)),     // filling the gap joins all 50
  lit('1 0 1 0 1'),                       // two cells score 9: take the left one
  lit('1 1 0 0 2 2 0'),                   // black at column 3 and white at column 4 or 7 all score 9
  lit('2 2 0 1 1 1'),                     // white makes 3, black makes 4
  lit('1 1 2 0 2 1 1'),                   // lines are cut by the other colour
  lit('0 1 1 0 2 2 2'),                   // the best cell is not the first empty one
  lit('1 0 2 1 0 2'),                     // nothing scores: first empty cell, 0
  random(1, 50, 0.4, 0.4),
  random(1, 50, 0.7, 0.1),
  random(1, 50, 0.2, 0.2),
];

// Subtask 2.
const s2 = [
  lit('1 0 0 0 2', '0 1 0 2 0', '0 0 0 0 0', '0 2 0 1 0', '2 0 0 0 1'),   // both diagonals through the centre
  lit('1 1 0 1 1', '0 0 1 0 0', '0 1 1 1 0', '1 0 1 0 1', '0 0 1 0 0'),   // several black lines cross the middle column
  lit('0 2 2', '2 0 0', '2 0 1'),                                          // row and column of two each: 0 points, not 16
  lit('0', '1', '1', '0', '2', '2', '2'),                                  // a single column
  random(6, 6, 0.35, 0.35),
  random(10, 10, 0.45, 0.45),
  random(50, 50, 0.3, 0.3),
  random(50, 50, 0.45, 0.45),
  random(50, 50, 0.8, 0.05),             // long black lines in every direction
  random(50, 50, 0.05, 0.05),
  random(50, 50, 0, 0),                  // empty board
  oneGap(50, 50, 0.5),
  oneGap(50, 50, 0.95),
  random(50, 2, 0.5, 0.3),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
