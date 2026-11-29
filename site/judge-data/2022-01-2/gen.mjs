import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20220112);
const LIMIT = 2n ** 60n;

/**
 * Plays the whole contest with exact integers. Returns the winner, the number
 * of rounds and the largest product of strength and adaptability that was compared.
 * slip: one typical mistake to make on purpose, to see whether an input can tell it apart:
 *   'tie'   a tie goes to the player behind
 *   'stale' the winner's new adaptability is worked out from the new strength
 *   'still' the loser's values do not grow
 *   'bye'   the player without an opponent goes behind the losers
 *   'life'  a player is only out after m + 1 losses
 */
export function play(m, strength, wit, order, slip = '') {
  const S = [0n, ...strength.map(BigInt)], T = [0n, ...wit.map(BigInt)];
  const losses = Array(strength.length + 1).fill(0);
  let line = order.slice(), rounds = 0, largest = 0n;
  while (line.length > 1 && rounds < 10000) {
    rounds++;
    const winners = [], losers = [];
    let i = 0;
    for (; i + 1 < line.length; i += 2) {
      const p = line[i], q = line[i + 1];
      const a = S[p], b = T[p], c = S[q], d = T[q];
      if (a * b > largest) largest = a * b;
      if (c * d > largest) largest = c * d;
      const firstWins = slip === 'tie' ? a * b > c * d : a * b >= c * d;
      let win, lose;
      if (firstWins) {
        win = p; lose = q;
        S[p] = a + (c * d) / (2n * b);
        T[p] = b + (c * d) / (2n * (slip === 'stale' ? S[p] : a));
        if (slip !== 'still') { S[q] = c + c / 2n; T[q] = d + d / 2n; }
      } else {
        win = q; lose = p;
        S[q] = c + (a * b) / (2n * d);
        T[q] = d + (a * b) / (2n * (slip === 'stale' ? S[q] : c));
        if (slip !== 'still') { S[p] = a + a / 2n; T[p] = b + b / 2n; }
      }
      winners.push(win);
      losses[lose]++;
      if (slip === 'life' ? losses[lose] <= m : losses[lose] < m) losers.push(lose);
    }
    const waiting = i < line.length ? [line[i]] : [];
    line = slip === 'bye' ? [...winners, ...losers, ...waiting] : [...winners, ...waiting, ...losers];
  }
  return { winner: line[0], rounds, largest };
}

/** small: the limits of subtask 1. Checks the promises of the statement. */
function lit(m, strength, wit, order, small = false) {
  const n = strength.length;
  if (n < 2 || n > (small ? 100 : 1000) || m < 1 || m > (small ? 1 : 5)) throw new Error('bad n or m');
  if (wit.length !== n || order.length !== n) throw new Error('lengths differ');
  if ([...strength, ...wit].some((v) => !Number.isInteger(v) || v < 1 || v > 100)) throw new Error('bad value');
  if ([...order].sort((x, y) => x - y).some((v, i) => v !== i + 1)) throw new Error('the order is not a permutation');
  const { largest } = play(m, strength, wit, order);
  if (largest >= LIMIT) throw new Error(`a product reaches ${largest}`);
  return { input: `${n} ${m}\n${strength.join(' ')}\n${wit.join(' ')}\n${order.join(' ')}\n` };
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const arr = (n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));
const ids = (n) => Array.from({ length: n }, (_, i) => i + 1);
/** Keeps drawing until every product stays below 2^60. */
function random(n, m, lo, hi, small = false, mixOrder = true) {
  for (let attempt = 0; attempt < 200; attempt++) {
    try {
      return lit(m, arr(n, lo, hi), arr(n, lo, hi), mixOrder ? shuffle(ids(n)) : ids(n), small);
    } catch (e) {
      if (!String(e.message).startsWith('a product')) throw e;
    }
  }
  throw new Error(`no contest of ${n} players with ${m} losses stays below 2^60`);
}
/** Like random(), but keeps drawing until every mistake in `slips` would name another winner. */
function sharp(n, m, lo, hi, slips, small = false) {
  for (let attempt = 0; attempt < 4000; attempt++) {
    const strength = arr(n, lo, hi), wit = arr(n, lo, hi), order = shuffle(ids(n));
    const right = play(m, strength, wit, order);
    if (right.largest >= LIMIT) continue;
    if (slips.every((slip) => play(m, strength, wit, order, slip).winner !== right.winner)) return lit(m, strength, wit, order, small);
  }
  throw new Error(`no input of ${n} players tells ${slips} apart`);
}
const S = (strength, wit, order) => lit(1, strength, wit, order, true);

// Subtask 1: n <= 100, one loss and you are out.
const s1 = [
  S([3, 2], [2, 3], [1, 2]),                  // 6 against 6: the one in front wins
  S([3, 2], [2, 3], [2, 1]),                  // the same players the other way round
  S([1, 100], [1, 100], [1, 2]),
  S([5, 5, 5], [5, 5, 5], [3, 1, 2]),         // three players: the last one waits a round
  S([10, 1, 1, 1, 1], [10, 1, 1, 1, 1], [5, 4, 3, 2, 1]),   // the strong one waits at the back
  S(Array(100).fill(7), Array(100).fill(7), ids(100)),       // all equal at the start
  sharp(100, 1, 1, 100, ['stale'], true),
  sharp(100, 1, 1, 100, ['stale'], true),
  sharp(99, 1, 1, 100, ['stale'], true),
  sharp(100, 1, 1, 6, ['tie'], true),
  sharp(64, 1, 1, 4, ['tie'], true),
  sharp(99, 1, 1, 5, ['tie'], true),
  sharp(37, 1, 1, 100, ['stale'], true),
  sharp(7, 1, 1, 6, ['tie'], true),
  sharp(100, 1, 20, 100, ['stale'], true),
  sharp(50, 1, 1, 3, ['tie'], true),
  random(100, 1, 90, 100, true),
  random(2, 1, 1, 100, true),
];

// Subtask 2.
const s2 = [
  lit(2, [3, 2], [2, 3], [1, 2]),             // the same two meet twice
  lit(5, [3, 2], [2, 3], [2, 1]),
  lit(2, [5, 1, 2, 8], [2, 9, 6, 1], [4, 3, 2, 1]),
  lit(3, [5, 5, 5], [5, 5, 5], [1, 2, 3]),
  sharp(1000, 1, 1, 100, ['stale']),
  sharp(1000, 2, 1, 100, ['still', 'life']),
  sharp(1000, 3, 1, 100, ['still', 'stale']),
  sharp(1000, 5, 1, 100, ['still', 'life']),       // the products pass 2^32
  sharp(1000, 5, 50, 100, ['stale', 'bye']),
  sharp(1000, 5, 1, 4, ['tie', 'still']),
  sharp(999, 4, 1, 100, ['bye', 'life']),
  sharp(513, 5, 1, 100, ['still', 'stale', 'life']),
  sharp(100, 5, 1, 100, ['still', 'bye', 'life']),
  sharp(30, 5, 1, 100, ['still', 'stale', 'bye']),
  sharp(1000, 2, 1, 5, ['tie', 'life']),
  sharp(8, 3, 1, 100, ['still', 'life']),
  sharp(200, 2, 1, 3, ['tie', 'bye']),
  random(1000, 2, 1, 100, false, false),      // in numbered order
];

export default { subtasks: [{ points: 50, tests: s1 }, { points: 50, tests: s2 }] };
