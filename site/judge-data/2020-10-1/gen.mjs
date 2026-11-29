import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20201011);

/** Checks the promises of the statement. */
function lit(first, second, n) {
  if (n < 1 || n > 100) throw new Error(`bad n ${n}`);
  if ([...first, ...second].some((v) => !Number.isInteger(v) || v < -100 || v > 100) || first.length !== 3 || second.length !== 3) throw new Error('bad coefficients');
  return { input: `${first.join(' ')}\n${second.join(' ')}\n${n}\n` };
}
const coef = (lo, hi) => [r.int(lo, hi), r.int(lo, hi), r.int(lo, hi)];
/** Random coefficients for which putting all n people in the first factory is better than every other way. */
function allFirst(n, lo = -100, hi = 100) {
  const value = (f, s, x) => f[0] * x * x + f[1] * x + f[2] + s[0] * (n - x) * (n - x) + s[1] * (n - x) + s[2];
  for (let tries = 0; tries < 50000; tries++) {
    const f = coef(lo, hi), s = coef(lo, hi);
    const top = value(f, s, n);
    let only = true;
    for (let x = 0; x < n && only; x++) if (value(f, s, x) >= top) only = false;
    if (only) return lit(f, s, n);
  }
  throw new Error(`no case for ${n}`);
}

// Subtask 1: two employees.
const s1 = [
  lit([1, 1, 1], [1, 1, 1], 2),           // 8 with both in one factory, 6 with one each
  lit([-1, 0, 0], [-1, 0, 0], 2),         // one each is best: -2
  lit([5, 0, 0], [0, 0, 0], 2),           // both in the first
  lit([0, 0, 0], [5, 0, 0], 2),           // both in the second
  lit([-5, 20, 0], [-5, 20, 0], 2),       // the middle: 30
  lit([0, 0, -7], [0, 0, -9], 2),         // only the constants count: -16 whatever is done
  lit([-100, -100, -100], [-100, -100, -100], 2),
  lit([100, 100, 100], [100, 100, 100], 2),
  lit([3, -8, 2], [-2, 9, -4], 2),
  lit(coef(-100, 100), coef(-100, 100), 2),
  lit(coef(-100, 100), coef(-100, 100), 2),
  lit(coef(-100, 0), coef(-100, 0), 2),
  lit(coef(-5, 5), coef(-5, 5), 2),
  lit(coef(0, 100), coef(-100, 0), 2),
  allFirst(2),                            // both in the first factory is the only best way
  allFirst(2, -100, 0),
  allFirst(2, -5, 5),
];

// Subtask 2.
const s2 = [
  lit([1, 1, 1], [1, 1, 1], 1),
  lit([-1, 0, -5], [-1, 0, -5], 1),       // negative whatever is done
  lit([100, 100, 100], [100, 100, 100], 100),     // the largest answer: everybody in one factory
  lit([-100, -100, -100], [-100, -100, -100], 100),   // both curves bend down: half and half is best, and still far below zero
  lit([-1, 60, 0], [-1, 100, 0], 100),    // best at 40 and 60
  lit([-2, 100, 5], [-3, 90, -5], 100),
  lit([0, 7, 0], [0, 7, 0], 100),         // the same for every way
  lit([1, -100, 0], [1, -100, 0], 100),   // valleys: best at one of the ends
  lit([-1, 3, 0], [2, -90, 50], 100),
  lit(coef(-100, 100), coef(-100, 100), 100),
  lit(coef(-100, 100), coef(-100, 100), 100),
  lit(coef(-100, 0), coef(-100, 0), 100),
  lit(coef(-100, -1), [r.int(-100, -1), r.int(50, 100), r.int(-100, 100)], 100),
  lit(coef(-10, 10), coef(-10, 10), 57),
  lit(coef(-100, 100), coef(-100, 100), 99),
  lit(coef(-100, 100), coef(-100, 100), 3),
  allFirst(100),                          // everybody in the first factory is the only best way
  allFirst(37, -100, 0),
  allFirst(5, -10, 10),
];

export default { subtasks: [{ points: 50, tests: s1 }, { points: 50, tests: s2 }] };
