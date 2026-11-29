import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20210111);

/** goods: three prices each. Checks the promises of the statement. */
function lit(d, goods) {
  if (goods.length < 1 || goods.length > 100 || d < 0 || d > 100) throw new Error('bad n or d');
  for (const g of goods) {
    if (g.length !== 3 || g.some((v) => !Number.isInteger(v) || v < 0 || v > 100)) throw new Error(`bad prices ${g}`);
    if ((g[0] + g[1] + g[2]) % 3 !== 0) throw new Error(`the average of ${g} is not whole`);
  }
  return { input: `${goods.length} ${d}\n${goods.map((g) => g.join(' ')).join('\n')}\n` };
}
/** Three prices in [lo, hi] whose sum is a multiple of 3. */
function prices(lo, hi) {
  for (;;) {
    const g = [r.int(lo, hi), r.int(lo, hi), r.int(lo, hi)];
    if ((g[0] + g[1] + g[2]) % 3 === 0) return g;
  }
}
/** Three prices whose highest and lowest are exactly `gap` apart. (No such prices have a whole average when the gap is 1: then the gap is 2.) */
function spread(gap) {
  if (gap === 1) gap = 2;
  for (;;) {
    const low = r.int(0, 100 - gap);
    const g = [low, low + gap, r.int(low, low + gap)];
    if ((g[0] + g[1] + g[2]) % 3 !== 0) continue;
    for (let i = 2; i > 0; i--) {
      const j = r.int(0, i);
      [g[i], g[j]] = [g[j], g[i]];
    }
    return g;
  }
}
const random = (n, d, lo = 0, hi = 100) => lit(d, Array.from({ length: n }, () => prices(lo, hi)));
/** Many goods right at the limit: gaps of d - 1, d and d + 1. */
const edge = (n, d) => lit(d, Array.from({ length: n }, () => spread(Math.max(0, Math.min(100, d + r.int(-1, 1))))));

// Subtask 1: one good.
const s1 = [
  lit(5, [[10, 16, 13]]),
  lit(6, [[10, 16, 13]]),             // exactly at the limit: bought
  lit(7, [[10, 16, 13]]),             // one short: not bought
  lit(0, [[4, 4, 4]]),                // d = 0: everything is bought
  lit(1, [[4, 4, 4]]),
  lit(100, [[0, 100, 50]]),
  lit(100, [[0, 99, 51]]),
  lit(3, [[9, 0, 3]]),                // the lowest is in the middle of the three
  lit(3, [[1, 7, 10]]),               // the highest comes last
  lit(3, [[10, 7, 1]]),               // the highest comes first
  lit(2, [[5, 6, 4]]),                // the last one is the lowest
  lit(10, [spread(10)]),
  lit(10, [spread(9)]),
  lit(40, [spread(41)]),
  random(1, 30),
  random(1, 50),
];

// Subtask 2.
const s2 = [
  random(100, 0),
  random(100, 100),
  random(100, 50),
  random(100, 30),
  random(100, 70),
  random(100, 10, 40, 60),
  edge(100, 20),
  edge(100, 50),
  edge(100, 1),
  edge(100, 99),
  edge(37, 33),
  lit(1, Array(100).fill([100, 100, 100])),      // nothing moves: nothing is bought
  lit(0, Array(100).fill([100, 100, 100])),      // the largest total: 10000
  lit(100, Array(100).fill([0, 100, 50])),
  random(2, 40),
  random(3, 40),
];

export default { subtasks: [{ points: 50, tests: s1 }, { points: 50, tests: s2 }] };
