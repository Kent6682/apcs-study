import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20231011);

/** Checks the promises of the statement. */
function lit(x, foods) {
  const n = foods.length;
  if (n < 3 || n > 20 || n % 2 === 0) throw new Error(`bad n ${n}`);
  if (new Set(foods).size !== n || foods.includes(x)) throw new Error(`repeated position: ${x} / ${foods}`);
  if ([x, ...foods].some((v) => v < -100 || v > 100)) throw new Error('position out of range');
  return { input: `${x} ${n}\n${foods.join(' ')}\n` };
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** `left` foods to the left of x and n - left to the right, all inside [lo, hi]. */
function sided(n, left, lo = -100, hi = 100) {
  for (;;) {
    const x = r.int(lo + left, hi - (n - left));
    const picked = new Set();
    while ([...picked].filter((v) => v < x).length < left) picked.add(r.int(lo, x - 1));
    while (picked.size < n) picked.add(r.int(x + 1, hi));
    if (picked.size === n) return lit(x, shuffle([...picked]));
  }
}

/**
 * The side with more foods has them all within 25 of x; the foods on the other
 * side are farther away than any of those. sign 1: every position is positive,
 * sign -1: every position is negative, 0: both.
 */
function lure(n, left, sign = 0) {
  const lo = sign > 0 ? 1 : -100, hi = sign < 0 ? -1 : 100;
  const leftIsMany = left > n - left;
  const many = Math.max(left, n - left), few = n - many;
  for (;;) {
    const x = r.int(lo + 30, hi - 30);
    const farLo = leftIsMany ? x + 26 : lo, farHi = leftIsMany ? hi : x - 26;
    if (farHi - farLo + 1 < few) continue;
    const near = new Set(), far = new Set();
    while (near.size < many) near.add(leftIsMany ? x - r.int(1, 25) : x + r.int(1, 25));
    while (far.size < few) far.add(r.int(farLo, farHi));
    return lit(x, shuffle([...near, ...far]));
  }
}

// Subtask 1: three foods.
const s1 = [
  lit(0, [-1, 1, 2]),
  lit(5, [1, 2, 3]),            // all to the left, and all positive
  lit(-5, [-1, -2, -3]),        // all to the right, and all negative
  lit(50, [60, 40, 30]),        // the farthest on the left, not the nearest
  lit(0, [-100, 1, 2]),         // the farthest food of all is on the side not taken
  lit(3, [90, 2, 1]),
  lit(-100, [100, 0, -99]),
  lit(100, [-100, 99, 0]),
  sided(3, 1),
  sided(3, 2),
  lure(3, 2),
  lure(3, 1),
  lure(3, 2, 1),
  lure(3, 2, 1),
  lure(3, 1, -1),
  lure(3, 1, -1),
];

// Subtask 2.
const s2 = [
  sided(19, 10),
  sided(19, 9),
  sided(19, 19),
  sided(19, 0),
  sided(19, 12, 10, 100),       // everything positive, more on the left
  sided(19, 7, -100, -10),      // everything negative, more on the right
  sided(13, 1),
  sided(17, 8, -12, 12),        // packed closely
  lit(0, [-1, -2, -3, -4, 100]),
  lit(0, [1, 2, 3, 4, -100]),
  lure(19, 10, 1),
  lure(19, 9, -1),
  lure(11, 6),
  lure(5, 3, 1),
  lure(7, 3, -1),
  lure(13, 6),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
