import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20240111);

/** The statement promises that no two characters have the same ability. */
function lit(chars) {
  const powers = chars.map(([a, d]) => a * a + d * d);
  if (new Set(powers).size !== powers.length) throw new Error(`equal abilities: ${JSON.stringify(chars)}`);
  if (chars.length < 3 || chars.length > 20) throw new Error('bad n');
  return { input: `${chars.length}\n${chars.map((c) => c.join(' ')).join('\n')}\n` };
}

function random(n, max) {
  for (;;) {
    const chars = Array.from({ length: n }, () => [r.int(1, max), r.int(1, max)]);
    if (new Set(chars.map(([a, d]) => a * a + d * d)).size !== n) continue;
    // keep only inputs where ranking by attack + defence would pick someone else
    const second = (key) => chars.map((c, i) => [key(c), i]).sort((x, y) => y[0] - x[0])[1][1];
    if (second(([a, d]) => a * a + d * d) !== second(([a, d]) => a + d)) return lit(chars);
  }
}

/**
 * Lopsided characters (one value high, one low) next to even ones. Ranking by
 * attack + defence gives a different order from ranking by the squares.
 */
function lopsided(n) {
  for (;;) {
    const chars = Array.from({ length: n }, () => {
      if (r.int(0, 1)) {
        const pair = [r.int(60, 100), r.int(1, 12)];
        return r.int(0, 1) ? pair : pair.reverse();
      }
      const t = r.int(44, 72);
      return [t, t + r.int(-3, 3)];
    });
    const sq = chars.map(([a, d]) => a * a + d * d), sum = chars.map(([a, d]) => a + d);
    if (new Set(sq).size !== n) continue;
    const second = (keys) => keys.map((k, i) => [k, i]).sort((x, y) => y[0] - x[0])[1][1];
    if (new Set(sum).size === n && second(sq) === second(sum)) continue;   // want the two rankings to disagree
    return lit(chars);
  }
}

// Subtask 1: three characters.
const s1 = [
  // abilities 72, 101, 145 in every order; the sums would rank them 12, 11, 13
  lit([[6, 6], [1, 10], [12, 1]]),      // rising: the middle one
  lit([[12, 1], [1, 10], [6, 6]]),      // falling
  lit([[1, 10], [12, 1], [6, 6]]),      // the largest in the middle
  lit([[6, 6], [12, 1], [1, 10]]),      // the second largest comes last
  lit([[1, 10], [6, 6], [12, 1]]),      // the old best must become second
  lit([[1, 1], [2, 2], [3, 3]]),
  lit([[100, 100], [100, 99], [99, 99]]),
  lit([[1, 9], [6, 7], [8, 1]]),        // 82, 85, 65: the largest sum of the two values is not what counts
  lit([[10, 1], [7, 7], [9, 5]]),       // 101, 98, 106
  lit([[1, 10], [7, 7], [6, 6]]),       // 101, 98, 72; by the sums it would be 11, 14, 12
  lit([[50, 50], [70, 5], [48, 49]]),   // 5000, 4925, 4705
  lopsided(3),
  lopsided(3),
  lopsided(3),
  random(3, 100),
  random(3, 10),
];

// Subtask 2.
const s2 = [
  lit(Array.from({ length: 20 }, (_, i) => [i + 1, 1])),          // rising all the way
  lit(Array.from({ length: 20 }, (_, i) => [20 - i, 1])),         // falling all the way
  lit([[5, 5], [1, 1], [2, 2], [3, 3], [4, 4]]),                  // the best is first; the second best is last
  lit([[4, 4], [5, 5], [1, 1], [2, 2], [3, 3]]),
  lit([[1, 100], [100, 2], [3, 100], [100, 4]]),
  random(20, 100),
  random(20, 12),
  lopsided(20),
  lopsided(20),
  lopsided(19),
  lopsided(8),
  lopsided(5),
  random(13, 100),
  random(4, 100),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
