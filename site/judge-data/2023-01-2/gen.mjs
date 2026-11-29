import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20230112);

/** Checks the promises of the statement. */
function lit(s, perms, rows) {
  const k = s.length, q = perms.length;
  if (k < 1 || k > 20 || q < 1 || q > 20 || rows < 1 || rows > k) throw new Error('bad K, Q or R');
  if (!/^[a-z]+$/.test(s)) throw new Error('bad string');
  for (const p of perms) {
    if (p.length !== k || [...p].sort((a, b) => a - b).some((v, i) => v !== i + 1)) throw new Error(`not a permutation: ${p}`);
  }
  return { input: `${k} ${q} ${rows}\n${s}\n${perms.map((p) => p.join(' ')).join('\n')}\n` };
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const perm = (k) => shuffle(Array.from({ length: k }, (_, i) => i + 1));
const word = (k, letters = 'abcdefghijklmnopqrstuvwxyz') => Array.from({ length: k }, () => letters[r.int(0, letters.length - 1)]).join('');
/** k different letters, so that every position can be told apart. */
const distinctWord = (k) => shuffle('abcdefghijklmnopqrstuvwxyz'.split('')).slice(0, k).join('');
const random = (k, q, rows, s = distinctWord(k)) => lit(s, Array.from({ length: q }, () => perm(k)), rows);
const rotate = (k) => Array.from({ length: k }, (_, i) => ((i + 1) % k) + 1);     // every character one place to the right

// Subtask 1: R = 1.
const s1 = [
  lit('a', [[1]], 1),
  lit('ab', [[2, 1]], 1),
  lit('abc', [[2, 3, 1]], 1),               // moving a to place 2 is not the same as taking place 2
  lit('abc', [[2, 3, 1], [2, 3, 1], [2, 3, 1]], 1),   // three turns bring it back
  lit('abcd', [[1, 2, 3, 4], [1, 2, 3, 4]], 1),       // nothing moves
  lit('abcde', [[5, 4, 3, 2, 1], [5, 4, 3, 2, 1]], 1),
  lit(distinctWord(20), Array.from({ length: 20 }, () => rotate(20)), 1),
  random(20, 20, 1),
  random(20, 20, 1),
  random(20, 20, 1, word(20, 'ab')),
  random(20, 1, 1),
  random(7, 20, 1),
  random(13, 9, 1),
  random(3, 20, 1),
  random(20, 20, 1, word(20)),
];

// Subtask 2.
const s2 = [
  lit('ab', [[2, 1], [2, 1]], 2),
  lit('abc', [[2, 3, 1]], 3),
  lit('xyz', [[3, 1, 2], [3, 1, 2]], 2),
  lit('a', [[1], [1], [1]], 1),
  lit(distinctWord(20), Array.from({ length: 20 }, () => rotate(20)), 20),
  random(20, 20, 20),
  random(20, 20, 20),
  random(20, 20, 19),
  random(20, 20, 2),
  random(20, 20, 20, word(20, 'abc')),
  random(20, 1, 20),
  random(12, 20, 7),
  random(5, 3, 5),
  random(8, 15, 8, word(8)),
  random(20, 7, 11),
  random(2, 20, 2),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
