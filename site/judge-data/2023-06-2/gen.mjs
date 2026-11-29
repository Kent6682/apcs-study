import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20230612);

/** Checks the promises of the statement. */
function lit(grid) {
  const n = grid.length, m = grid[0].length;
  if (n < 1 || n > 50 || m < 1 || m > 50) throw new Error(`bad size ${n} x ${m}`);
  for (const row of grid) {
    if (row.length !== m) throw new Error('rows of different lengths');
    if (row.some((v) => !Number.isInteger(v) || v < 0 || v > 9)) throw new Error('bad digit');
  }
  return { input: `${n} ${m}\n${grid.map((row) => row.join(' ')).join('\n')}\n` };
}
/** digits: the digits to draw from; repeat one to make it more likely. */
const random = (n, m, digits) =>
  lit(Array.from({ length: n }, () => Array.from({ length: m }, () => digits[r.int(0, digits.length - 1)])));
const filled = (n, m, v) => lit(Array.from({ length: n }, () => Array(m).fill(v)));
const ANY = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

// Subtask 1: one row.
const s1 = [
  lit([[0]]),
  lit([[5]]),                             // alone in the matrix: the sum is the number itself
  lit([[1, 1, 1]]),                       // the middle one reaches both neighbours: 3
  lit([[3, 3, 3, 1, 3, 3, 3]]),
  lit([[9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 9]]),   // the two 9s are 11 apart: neither reaches the other
  lit([[2, 4, 4, 0, 6, 4, 4, 2]]),
  filled(1, 50, 0),                       // every position is special
  filled(1, 50, 9),
  filled(1, 50, 5),
  random(1, 50, ANY),
  random(1, 50, ANY),
  random(1, 50, [0, 1, 2]),
  random(1, 50, [0, 0, 0, 5]),
  random(1, 50, [1, 2, 3, 4]),
  random(1, 49, [7, 8, 9]),
  random(1, 8, ANY),
  random(1, 20, [0, 1]),
];

// Subtask 2.
const s2 = [
  lit([[1, 5], [5, 1]]),                  // 1 + 5 + 5 = 11 for the 1s: the far corner is 2 away and must not be counted
  lit([[1, 0, 1], [0, 1, 0], [1, 0, 1]]), // every 1 sees only 0s within distance 1; the diagonal neighbours are too far
  lit([[0, 2, 0], [2, 9, 2], [0, 2, 0]]), // the middle: everything is 17
  lit([[2, 0, 0], [0, 0, 0], [0, 0, 5]]), // distance 2 from the corner is a diamond, not a square
  lit([[4, 0, 0, 0, 4], [0, 0, 0, 0, 0], [0, 0, 2, 0, 0], [0, 0, 0, 0, 0], [4, 0, 0, 0, 4]]),   // the 2 does not reach the corners; each 4 reaches two other 4s but not the opposite one
  filled(50, 50, 0),                      // 2500 special positions
  filled(50, 50, 1),
  filled(50, 50, 9),
  random(50, 50, ANY),
  random(50, 50, ANY),
  random(50, 50, [0, 1, 2, 3]),
  random(50, 50, [0, 0, 0, 0, 9]),
  random(50, 50, [5, 6, 7, 8, 9]),
  random(50, 1, ANY),
  random(2, 50, ANY),
  random(49, 37, [1, 2]),
  random(7, 9, ANY),
  random(3, 3, ANY),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
