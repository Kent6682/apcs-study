import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20220614);

/** small: the limits of subtask 1. Checks the promises of the statement. */
function lit(a, b, small = false) {
  const max = small ? 200 : 1000;
  if (a.length < 1 || a.length > max || b.length < 1 || b.length > max) throw new Error('bad n or m');
  if ([...a, ...b].some((v) => !Number.isInteger(v) || v < -100 || v > 100)) throw new Error('bad value');
  return { input: `${a.length} ${b.length}\n${a.join(' ')}\n${b.join(' ')}\n` };
}
const arr = (n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));
/** Mostly small numbers of both signs, with a few large ones: long runs are worth it only in places. */
const spiky = (n) => Array.from({ length: n }, () => (r.int(0, 9) === 0 ? r.int(-100, 100) : r.int(-6, 4)));
/** b is a piece of a (possibly turned round) with noise: the best pairing lines that piece up. */
function planted(n, m, reversed) {
  const a = arr(n, -100, 100);
  const start = r.int(0, n - m);
  let b = a.slice(start, start + m).map((v) => (r.int(0, 9) === 0 ? r.int(-100, 100) : v));
  if (reversed) b = b.reverse();
  return [a, b];
}
const S = (a, b) => lit(a, b, true);

// Subtask 1: n, m <= 200.
const s1 = [
  S([5], [7]),
  S([-5], [7]),                              // one pair is the least that can be taken: -35
  S([1, 2, 3], [-1, -2, -3]),                // everything negative: the single pair closest to 0
  S([1, 2, 3], [3, 2, 1]),                   // 14 with one of them turned round, 10 without
  S([3, -1, 3], [3, -1, 3]),                 // the middle pair is (-1)(-1) = 1: 19
  S([3, -9, 3], [3, 1, 3]),                  // not worth it: 9
  S([1, 2], [5, 5, 5, 9, 9]),                // lengths differ: the best pair of positions is 1,2 against 9,9
  S([4, -100, 4, 4], [4, 4, -100, 4]),       // shifted by one, the two -100 meet: 16 + 10000 + 16
  S(arr(200, -100, 100), arr(200, -100, 100)),
  S(...planted(200, 120, true)),
  S(...planted(150, 150, true)),
  S(...planted(200, 30, true)),
  S(arr(200, 1, 100), arr(200, 1, 100)),     // all positive: everything, either way round
  S(arr(200, -100, -1), arr(200, 1, 100)),   // all products negative
  S(spiky(200), spiky(200)),
  S(...planted(200, 60, false)),
  S(...planted(200, 60, true)),
  S(arr(200, 1, 100), arr(1, -100, -1)),     // every product is negative: one pair, the one nearest to 0
  S(arr(3, -100, -1), arr(200, 1, 100)),
];

// Subtask 2.
const s2 = [
  lit(Array(1000).fill(100), Array(1000).fill(100)),         // the largest answer: 10^7
  lit(Array(1000).fill(100), Array(1000).fill(-100)),        // the smallest: -10^4
  lit(Array.from({ length: 1000 }, (_, i) => (i % 2 ? -100 : 100)), Array.from({ length: 1000 }, (_, i) => (i % 2 ? 100 : -100))),   // lines up after a shift by one
  lit(Array.from({ length: 1000 }, (_, i) => (i % 100) - 50), Array.from({ length: 1000 }, (_, i) => 50 - (i % 100))),
  lit(arr(1000, -100, 100), arr(1000, -100, 100)),
  lit(...planted(1000, 700, true)),
  lit(...planted(1000, 150, true)),
  lit(...planted(999, 500, true)),
  lit(spiky(1000), spiky(1000)),
  lit(spiky(1000), spiky(999)),
  lit(...planted(1000, 300, false)),
  lit(...planted(1000, 300, true)),
  lit(...planted(1000, 1000, true)),
  lit(arr(1000, -100, 100), arr(1, -100, 100)),
  lit(arr(1, -100, 100), arr(1000, -100, 100)),
  lit(arr(1000, 1, 100), arr(457, -100, -1)),
  lit(arr(1000, -100, -50), arr(1000, 50, 100)),
  lit(arr(1000, -100, -1), arr(1000, 1, 100)),
];

export default { subtasks: [{ points: 20, tests: s1 }, { points: 80, tests: s2 }] };
