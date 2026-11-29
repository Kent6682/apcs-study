import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20260623);

/** b is the screen that turns into a after moving right `right` times and down `down` times. */
function test(a, right, down) {
  const N = a.length, M = a[0].length;
  const b = a.map((_, i) => Array.from({ length: M }, (_, j) => a[(i + down) % N][(j + right) % M]).join(''));
  return { input: `${N} ${M}\n${a.join('\n')}\n${b.join('\n')}\n` };
}

const screen = (N, M, letters) => Array.from({ length: N }, () => Array.from({ length: M }, () => letters[r.int(0, letters.length - 1)]).join(''));
/** A screen that repeats every `pr` rows and `pc` columns, so several answers exist. */
function periodic(N, M, pr, pc, letters) {
  const tile = screen(pr, pc, letters);
  return Array.from({ length: N }, (_, i) => Array.from({ length: M }, (_, j) => tile[i % pr][j % pc]).join(''));
}
/** Every cell depends on (i + j) mod p: moving right once equals moving down once. */
const diagonal = (N, M, p, letters) => Array.from({ length: N }, (_, i) => Array.from({ length: M }, (_, j) => letters[(i + j) % p]).join(''));

/** Every cell depends on (i - j) mod p: moving right once undoes moving down once. */
const antiDiagonal = (N, M, p, letters) => Array.from({ length: N }, (_, i) => Array.from({ length: M }, (_, j) => letters[(((i - j) % p) + p) % p]).join(''));

const ALL = '.ABCDEFGHIJKLMNOPQRSTUVWXYZ';

// Subtask 1: a single row.
const s1 = [
  test(['A'], 0, 0),
  test(['AB.C'], 3, 0),
  test(['HELLO.WORLD'], 0, 0),
  test(['ABABAB'], 3, 0),                    // repeats every 2: the answer is 1, not 3
  test(['.....'], 2, 0),                     // every shift works: 0
  test([screen(1, 50, ALL)[0]], 49, 0),
  test([screen(1, 50, '.A')[0]], 17, 0),
  test(periodic(1, 48, 1, 6, 'AB.'), 5, 0),
  test(['.'.repeat(49) + 'Z'], 1, 0),
];

// Subtask 2.
const s2 = [
  test(['AB', 'CD'], 1, 1),
  test(['A', 'B', '.', 'C'], 0, 3),          // a single column
  test(screen(5, 7, ALL), 0, 4),
  test(screen(50, 50, ALL), 49, 49),
  test(screen(50, 50, ALL), 0, 0),
  test(screen(50, 50, '.A'), 23, 31),
  test(screen(50, 50, '.'), 10, 10),         // blank screen
  test(periodic(50, 50, 5, 10, ALL), 7, 3),
  test(periodic(48, 48, 6, 4, '.AB'), 3, 5),
  test(periodic(50, 50, 50, 1, ALL), 30, 20), // every row is one repeated letter: any r works
  test(periodic(50, 50, 1, 50, ALL), 30, 20), // every column is one repeated letter: any d works
  test(diagonal(48, 48, 6, 'ABC.DE'), 2, 2),  // (4, 0), (3, 1), ... all work: fewest downs wins
  test(diagonal(40, 30, 10, 'ABCDEFGHI.'), 9, 8),
  test(screen(37, 41, 'AB'), 40, 36),
  test(diagonal(50, 50, 5, 'AB.CD'), 1, 2),    // the smallest r is not part of the best answer
  test(antiDiagonal(48, 48, 6, 'ABCDE.'), 2, 3),
  test(antiDiagonal(42, 35, 7, 'A.B.C.D'), 6, 1),
];

export default { subtasks: [{ points: 40, tests: s1 }, { points: 60, tests: s2 }] };
