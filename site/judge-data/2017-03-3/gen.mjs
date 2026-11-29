import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20170313);

/** small: N <= 5 and the first step goes left. Checks the promises of the statement. */
function lit(dir, rows, small = false) {
  const n = rows.length;
  if (n < 3 || n > 49 || n % 2 === 0 || ![0, 1, 2, 3].includes(dir)) throw new Error('bad N or direction');
  if (small && (n > 5 || dir !== 0)) throw new Error('not subtask 1');
  if (rows.some((row) => row.length !== n || row.some((v) => !Number.isInteger(v) || v < 0 || v > 9))) throw new Error('bad cell');
  return { input: `${n}\n${dir}\n${rows.map((row) => row.join(' ')).join('\n')}\n` };
}
const grid = (n) => Array.from({ length: n }, () => Array.from({ length: n }, () => r.int(0, 9)));
/** Every cell shows how far it is from the centre (mod 10): mistakes in the path show at once. */
const rings = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => Math.max(Math.abs(i - (n - 1) / 2), Math.abs(j - (n - 1) / 2)) % 10));
/** Cells numbered row by row (mod 10). */
const counted = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i * n + j) % 10));

// Subtask 1: N <= 5, first step to the left.
const s1 = [
  lit(0, [[1, 2, 3], [4, 5, 6], [7, 8, 9]], true),
  lit(0, [[3, 4, 2, 1, 4], [4, 2, 3, 8, 9], [2, 1, 9, 5, 6], [4, 2, 3, 7, 8], [1, 2, 6, 4, 3]], true),
  lit(0, counted(5), true),
  lit(0, counted(3), true),
  lit(0, grid(3), true),
  lit(0, grid(5), true),
  lit(0, grid(5), true),
  lit(0, rings(5), true),
];

// Subtask 2.
const s2 = [
  lit(1, [[4, 1, 2], [3, 0, 5], [6, 7, 8]]),
  lit(2, [[1, 2, 3], [4, 5, 6], [7, 8, 9]]),
  lit(3, [[1, 2, 3], [4, 5, 6], [7, 8, 9]]),
  lit(1, [[3, 4, 2, 1, 4], [4, 2, 3, 8, 9], [2, 1, 9, 5, 6], [4, 2, 3, 7, 8], [1, 2, 6, 4, 3]]),
  lit(1, counted(5)), lit(2, counted(5)), lit(3, counted(5)),
  lit(0, counted(7)), lit(1, grid(7)), lit(2, grid(9)), lit(3, grid(11)),
  lit(0, grid(49)), lit(1, grid(49)), lit(2, grid(49)), lit(3, grid(49)),
  lit(0, counted(49)), lit(3, counted(49)),
  lit(1, counted(47)), lit(2, grid(47)),
  lit(2, rings(49)),
  lit(0, grid(25)), lit(3, grid(33)), lit(1, counted(13)), lit(2, counted(21)),
];

export default { subtasks: [{ points: 20, tests: s1 }, { points: 80, tests: s2 }] };
