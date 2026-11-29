import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20200112);

/** A and B are lists of rows. Checks the promises of the statement. */
function lit(A, B, rr, row = false) {
  const s = A.length, t = A[0].length, n = B.length, m = B[0].length;
  if (s < 1 || s > n || n > 10 || t < 1 || t > m || m > 100 || rr < 1 || rr > 100) throw new Error('bad sizes');
  if (row && (s !== 1 || n !== 1)) throw new Error('subtask 1 has one row');
  for (const M of [A, B]) for (const line of M) {
    if (line.length !== M[0].length || line.some((v) => !Number.isInteger(v) || v < 0 || v > 9)) throw new Error('bad matrix');
  }
  return { input: `${s} ${t} ${n} ${m} ${rr}\n${A.map((l) => l.join(' ')).join('\n')}\n${B.map((l) => l.join(' ')).join('\n')}\n` };
}
/**
 * The answer, or what a typical mistake would print.
 *  strict: wants a distance below r     short: forgets the last row and the last column of positions
 *  any: the closest sum of all blocks   signed: no absolute value (takes the smallest sum − sum of A)
 */
function solve(A, B, rr, slip = '') {
  const s = A.length, t = A[0].length, n = B.length, m = B[0].length;
  const sumA = A.flat().reduce((x, y) => x + y, 0);
  let count = 0, best = null;
  const endTop = slip === 'short' ? n - s - 1 : n - s, endLeft = slip === 'short' ? m - t - 1 : m - t;
  for (let top = 0; top <= endTop; top++) for (let left = 0; left <= endLeft; left++) {
    let diff = 0, sum = 0;
    for (let i = 0; i < s; i++) for (let j = 0; j < t; j++) { const v = B[top + i][left + j]; if (v !== A[i][j]) diff++; sum += v; }
    const fits = slip === 'strict' ? diff < rr : diff <= rr;
    if (fits) count++;
    if (fits || slip === 'any') {
      const gap = slip === 'signed' ? sum - sumA : Math.abs(sum - sumA);
      if (best === null || gap < best) best = gap;
    }
  }
  return `${count} ${best === null || (slip === 'any' && count === 0) ? -1 : best}`;
}
const grid = (rows, cols, hi) => Array.from({ length: rows }, () => Array.from({ length: cols }, () => r.int(0, hi)));
/** B is random with digits 0..hi; `copies` blocks are overwritten with A after changing up to `noise` cells. */
function planted(s, t, n, m, hi, copies, noise) {
  const A = grid(s, t, hi), B = grid(n, m, hi);
  for (let c = 0; c < copies; c++) {
    const top = r.int(0, n - s), left = r.int(0, m - t);
    for (let i = 0; i < s; i++) for (let j = 0; j < t; j++) B[top + i][left + j] = A[i][j];
    for (let k = r.int(0, noise); k > 0; k--) B[top + r.int(0, s - 1)][left + r.int(0, t - 1)] = r.int(0, 9);
  }
  return [A, B];
}
/** A planted input on which every one of the listed mistakes prints something else than the answer. */
function telling(s, t, n, m, hi, copies, rr, slips, row = false) {
  for (let tries = 0; tries < 20000; tries++) {
    const [A, B] = planted(s, t, n, m, hi, copies, rr + 1);
    const right = solve(A, B, rr);
    if (slips.every((slip) => solve(A, B, rr, slip) !== right)) return lit(A, B, rr, row);
  }
  throw new Error(`no telling input for ${s} ${t} ${n} ${m} ${slips}`);
}
/** A is all nines and B has no nine: every cell differs, so nothing fits as long as r is below the size of A. */
const nothing = (s, t, n, m, rr, row = false) => lit(Array.from({ length: s }, () => Array(t).fill(9)), grid(n, m, 8), rr, row);
const ALL = ['strict', 'short', 'any', 'signed'];
const R = (A, B, rr) => lit([A], [B], rr, true);

// Subtask 1: one row.
const s1 = [
  R([4], [4], 1),
  R([4], [7], 1),                                   // one cell, distance 1: fits, the sums differ by 3
  R([1, 1], [2, 2, 2], 1),                          // nothing fits: 0 and -1
  R([1, 2, 3], [1, 2, 3], 1),                       // A is as wide as B
  R([1, 2, 3], [9, 9, 9, 1, 2, 3], 1),              // the only fitting block is the last one
  R([5, 5], [5, 0, 9, 5, 5, 9], 1),
  R([9, 0, 9], [0, 9, 0, 9, 0, 9, 0], 2),           // distance 0 and 3 in turn
  R([3, 3, 3, 3], [3, 3, 3, 3, 3, 3, 3, 3], 100),   // r larger than the block
  telling(1, 3, 1, 12, 3, 2, 1, ALL, true),
  telling(1, 5, 1, 40, 2, 3, 2, ALL, true),
  telling(1, 8, 1, 100, 2, 5, 3, ALL, true),
  telling(1, 30, 1, 100, 1, 4, 10, ALL, true),
  telling(1, 10, 1, 100, 9, 6, 4, ['strict', 'short', 'any'], true),
  telling(1, 99, 1, 100, 1, 1, 60, ['short'], true),             // two positions only
  lit(grid(1, 100, 9), grid(1, 100, 9), 100, true), // one block, everything may differ
  nothing(1, 5, 1, 60, 4, true),
  nothing(1, 2, 1, 100, 1, true),
  nothing(1, 50, 1, 100, 49, true),
  lit(grid(1, 1, 9), grid(1, 100, 9), 1, true),     // a single cell: every block fits
];

// Subtask 2.
const s2 = [
  lit([[1, 2], [3, 4]], [[1, 2], [3, 4]], 1),
  lit([[1, 2], [3, 4]], [[0, 0, 0], [0, 1, 2], [0, 3, 4]], 1),      // the block in the last corner
  lit([[7], [7]], [[7, 1], [7, 1], [1, 7], [1, 7]], 1),             // one column
  lit([[1, 1], [1, 1]], [[2, 2, 2], [2, 2, 2]], 3),                 // distance 4 everywhere: -1
  lit([[9, 9], [9, 9]], [[9, 9, 0], [9, 0, 0], [0, 0, 9]], 2),
  telling(2, 2, 4, 6, 3, 2, 1, ALL),
  telling(3, 3, 5, 5, 4, 2, 2, ALL),
  telling(2, 5, 6, 30, 2, 4, 3, ALL),
  telling(3, 4, 10, 100, 2, 8, 3, ALL),
  telling(5, 10, 10, 100, 1, 6, 12, ALL),
  telling(10, 10, 10, 100, 1, 5, 30, ALL),
  telling(4, 25, 10, 100, 1, 5, 35, ALL),
  telling(1, 4, 10, 100, 3, 9, 1, ALL),
  telling(6, 50, 10, 100, 1, 3, 100, ['strict', 'short', 'any']),
  lit(grid(10, 100, 9), grid(10, 100, 9), 100),                     // one block
  nothing(2, 2, 10, 100, 3),
  nothing(10, 11, 10, 100, 100),
  nothing(3, 7, 8, 40, 20),
  lit(grid(10, 10, 0), grid(10, 100, 0), 1),                        // all zeros: every block is A
];

export default { subtasks: [{ points: 50, tests: s1 }, { points: 50, tests: s2 }] };
