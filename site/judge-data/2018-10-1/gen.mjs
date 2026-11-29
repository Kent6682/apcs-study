import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20181011);

/** Checks the promises of the statement. */
function lit(strings) {
  if (strings.length < 1 || strings.length > 1000) throw new Error('bad N');
  if (strings.some((s) => !/^[A-Z]{1,1000}$/.test(s))) throw new Error('bad string');
  return { input: `${strings.length}\n${strings.join('\n')}\n` };
}
const kinds = (s) => new Set(s).size;
/** How many times the letter changes from one character to the next, plus 1. */
const changes = (s) => 1 + [...s].filter((ch, i) => i > 0 && ch !== s[i - 1]).length;
/**
 * The string to print. The answer, or what a typical mistake would print:
 *  first: with equal counts the first one stays      last: with equal counts the last one wins
 *  length: the shortest string                       changes: counts changes of letter, not different letters
 *  most: the most different letters                  largest: with equal counts the largest in dictionary order
 */
function choose(strings, slip = '') {
  const score = (s) => (slip === 'length' ? s.length : slip === 'changes' ? changes(s) : slip === 'most' ? -kinds(s) : kinds(s));
  let best = strings[0];
  for (const s of strings.slice(1)) {
    const a = score(s), b = score(best);
    if (a < b) best = s;
    else if (a === b) {
      if (slip === 'first') continue;
      if (slip === 'last' || (slip === 'largest' ? s > best : s < best)) best = s;
    }
  }
  return best;
}
const word = (len, letters) => Array.from({ length: len }, () => letters[r.int(0, letters.length - 1)]).join('');
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
/** n random strings: each picks minPool..pool letters of the alphabet and a length of minLen..maxLen. */
function random(n, maxLen, pool, minLen, minPool) {
  return Array.from({ length: n }, () => {
    const letters = Array.from({ length: r.int(minPool, pool) }, () => ABC[r.int(0, 25)]).join('');
    return word(r.int(minLen, maxLen), letters);
  });
}
/** Random strings on which every one of the listed mistakes prints something else than the answer. */
function telling(n, maxLen, pool, slips, minLen = 1, minPool = 1) {
  for (let tries = 0; tries < 50000; tries++) {
    const strings = random(n, maxLen, pool, minLen, minPool);
    const right = choose(strings);
    if (slips.every((slip) => choose(strings, slip) !== right)) return lit(strings);
  }
  throw new Error(`no telling strings for ${n} ${slips}`);
}
const ALL = ['first', 'last', 'length', 'changes', 'most', 'largest'];

const tests = [
  lit(['A']),
  lit(['ABBCAAB', 'AABBACC', 'AAPPCCSS']),
  lit(['ZZZZ', 'Z']),                                // a beginning of another string comes first
  lit(['Z', 'ZZZZ']),
  lit(['ABAB', 'ABC']),                              // 2 letters against 3, although the letter changes more often
  lit(['AB', 'BA', 'AB']),
  lit(['QWERTY', 'ASDFGH', 'ZXCVBN']),               // all six letters: ASDFGH
  lit(['BBBBBBBBBB', 'AB', 'C']),                    // one letter: BBBBBBBBBB before C
  lit([ABC, ABC.split('').reverse().join(''), 'A'.repeat(1000)]),
  telling(4, 6, 3, ALL),
  telling(6, 8, 4, ALL),
  telling(10, 12, 5, ALL),
  telling(30, 20, 6, ALL, 3, 2),
  telling(100, 30, 8, ALL, 6, 3),
  telling(300, 20, 5, ALL, 8, 3),
  telling(1000, 12, 6, ALL, 8, 4),
  telling(1000, 30, 26, ['first', 'last', 'length', 'most', 'largest'], 20, 10),
  telling(500, 6, 3, ['first', 'last', 'most', 'largest'], 3, 2),
  telling(50, 100, 10, ALL, 30, 4),
  { params: [1, 1000, 1000, 26, 0], label: 'N = 1000，長度最多 1000，隨機' },
  { params: [2, 1000, 1000, 3, 0], label: 'N = 1000，只有三種字母' },
  { params: [3, 1000, 1000, 5, 1], label: 'N = 1000，種類都一樣，只有最後幾個字不同' },
  { params: [4, 1000, 1000, 7, 2], label: 'N = 1000，其中一個少一種字母' },
  { params: [5, 1000, 1000, 4, 3], label: 'N = 1000，每個字串都是同一個長字串的開頭' },
  { params: [6, 1000, 1000, 26, 1], label: 'N = 1000，26 種字母都用到' },
  { params: [7, 999, 3, 2, 0], label: 'N = 999，很短的字串' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 100, tests }] };
