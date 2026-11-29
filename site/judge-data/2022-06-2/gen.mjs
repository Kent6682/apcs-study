import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20220612);

/** One round of the encryption, written the way the statement describes it. */
function encrypt(s, e) {
  const n = s.length;
  let chars = s.split('');
  const ones = e.split('').filter((ch) => ch === '1').length;
  if (ones % 2 === 1) {
    const half = Math.floor(n / 2);
    chars = [...chars.slice(n - half), ...chars.slice(half, n - half), ...chars.slice(0, half)];
  }
  let out = '';
  for (const ch of e) out += ch === '0' ? chars.shift() : chars.pop();
  return out;
}

/** original: the string before any encryption; keys: applied in this order. */
function lit(original, keys) {
  const n = original.length, m = keys.length;
  if (n < 1 || n > 100 || m < 1 || m > 100) throw new Error('bad m or n');
  if (!/^[A-Z]+$/.test(original)) throw new Error('bad string');
  let t = original;
  for (const e of keys) {
    if (e.length !== n || !/^[01]+$/.test(e)) throw new Error(`bad key ${e}`);
    t = encrypt(t, e);
  }
  return { input: `${m} ${n}\n${keys.join('\n')}\n${t}\n` };
}

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const word = (n, letters = LETTERS) => Array.from({ length: n }, () => letters[r.int(0, letters.length - 1)]).join('');
/** n different letters when n <= 26, so that every position can be told apart. */
const distinctWord = (n) => {
  const pool = LETTERS.split('');
  for (let i = pool.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return Array.from({ length: n }, (_, i) => pool[i % 26]).join('');
};
/** A key with exactly `ones` 1s at random places. */
function key(n, ones) {
  const bits = Array(n).fill('0');
  let placed = 0;
  while (placed < ones) {
    const at = r.int(0, n - 1);
    if (bits[at] === '0') {
      bits[at] = '1';
      placed++;
    }
  }
  return bits.join('');
}
const anyKey = (n) => key(n, r.int(0, n));
const random = (n, m, s = distinctWord(n)) => lit(s, Array.from({ length: m }, () => anyKey(n)));

// Subtask 1: one key.
const s1 = [
  lit('A', ['0']),
  lit('A', ['1']),
  lit('AB', ['00']),                    // nothing moves
  lit('AB', ['10']),                    // the halves swap, then the last is taken first
  lit('AB', ['11']),
  lit('ABC', ['100']),                  // odd length, odd number of 1s: the middle stays
  lit('ABCDE', ['00000']),
  lit('ABCDE', ['11111']),              // five 1s: swapped and read backwards
  lit('ABCDEF', ['111111']),            // six 1s: only read backwards
  lit('ABCDEF', ['010101']),
  lit('ABCDEFG', ['1000000']),
  lit(distinctWord(26), [key(26, 13)]),
  lit(distinctWord(25), [key(25, 12)]),
  lit(distinctWord(25), [key(25, 13)]),
  lit(distinctWord(100), [key(100, 51)]),
  lit(distinctWord(100), [key(100, 50)]),
  lit(distinctWord(99), [key(99, 49)]),
  lit(word(100), [key(100, 1)]),
  lit(word(99, 'AB'), [key(99, 99)]),
  random(100, 1),
];

// Subtask 2.
const s2 = [
  lit('AB', ['10', '10']),              // the same key twice does not undo itself
  lit('ABC', ['100', '001']),
  lit('ABCD', ['1000', '0111', '0000']),
  lit('ABCDE', ['10000', '01000', '00100', '00010', '00001']),
  random(100, 100),
  random(100, 100),
  random(99, 100),
  random(26, 100),
  random(25, 99),
  random(100, 2),
  random(100, 3),
  random(7, 50),
  random(2, 100),
  random(1, 100),
  lit(distinctWord(100), Array.from({ length: 100 }, () => key(100, 1))),      // every key swaps the halves
  lit(distinctWord(99), Array.from({ length: 100 }, (_, i) => key(99, i % 2 ? 98 : 99))),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
