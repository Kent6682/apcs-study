import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20200711);

/** carts: one list of non-zero numbers per customer. simple: the limits of subtask 1. Checks the promises of the statement. */
function lit(a, b, carts, simple = false) {
  if (a < 1 || a > 100 || b < 1 || b > 100 || a === b) throw new Error('bad a or b');
  if (carts.length < 1 || carts.length > 100) throw new Error('bad n');
  for (const cart of carts) {
    if (cart.length < 1 || cart.length > 100 || cart.some((v) => !Number.isInteger(v) || v === 0 || Math.abs(v) > 100)) throw new Error(`bad record ${cart}`);
    if (simple && (cart.length !== 2 || cart.some((v) => v < 0))) throw new Error('subtask 1 records are two positive numbers');
  }
  return { input: `${a} ${b}\n${carts.length}\n${carts.map((c) => [...c, 0].join(' ')).join('\n')}\n` };
}
/** One of a few goods near a and b, so that the two watched goods come up often. */
const near = (a, b) => [a, b, a, b, r.int(1, 100), r.int(1, 100)][r.int(0, 5)];
/** A record of `len` moves; takeOut: chance that a move takes something out. */
function cart(a, b, len, takeOut) {
  return Array.from({ length: len }, () => (r.next() < takeOut ? -near(a, b) : near(a, b)));
}
const pairs = (a, b, n) => lit(a, b, Array.from({ length: n }, () => [near(a, b), near(a, b)]), true);
const full = (a, b, n, len, takeOut) => lit(a, b, Array.from({ length: n }, () => cart(a, b, r.int(1, len), takeOut)));

// Subtask 1: two goods put in, nothing taken out.
const s1 = [
  lit(1, 2, [[1, 2]], true),
  lit(1, 2, [[2, 1]], true),                       // the other way round counts too
  lit(1, 2, [[1, 1]], true),                       // twice the same good is not both
  lit(1, 2, [[3, 4]], true),
  lit(7, 100, [[7, 100], [100, 7], [7, 7], [100, 100], [7, 99]], true),
  lit(50, 51, Array(100).fill([50, 51]), true),    // everybody
  lit(50, 51, Array(100).fill([51, 52]), true),    // nobody
  pairs(3, 8, 100),
  pairs(99, 100, 100),
  pairs(1, 100, 100),
  pairs(40, 41, 57),
  pairs(12, 21, 100),
];

// Subtask 2.
const s2 = [
  lit(1, 2, [[1]]),                                // a record with a single move
  lit(1, 2, [[1, 2, -1]]),                         // put in and taken out again: not bought
  lit(1, 2, [[1, 2, -1, 1]]),                      // and put in once more: bought
  lit(1, 2, [[-1, 1, 1, 2]]),                      // taken out before it was ever put in: one left
  lit(1, 2, [[1, 1, 1, -1, -1, 2, 2, -2]]),
  lit(1, 2, [[1, 2, -1, -2, 2, 1, -2]]),           // good 2 ends at 0
  lit(5, 6, [[5, 6, 7, -7, 8, -5, 5, 9]]),         // other goods come and go
  lit(3, 9, [[3, 9, -3, 3, -9], [9, 9, 3, -9, 3, -3]]),
  full(4, 9, 100, 100, 0.3),
  full(4, 9, 100, 100, 0.45),
  full(1, 100, 100, 100, 0.5),
  full(60, 61, 100, 20, 0.4),
  full(7, 8, 100, 6, 0.3),
  full(7, 8, 100, 3, 0.2),
  full(30, 70, 100, 100, 0.1),
  full(2, 3, 43, 50, 0.48),
];

export default { subtasks: [{ points: 50, tests: s1 }, { points: 50, tests: s2 }] };
