import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20240613);

/** Is every word of length L over `letters` somewhere in s? The statement promises it is not. */
function everyWordPresent(letters, L, s) {
  const K = letters.length;
  const total = K ** L;
  const seen = new Set();
  for (let i = 0; i + L <= s.length; i++) {
    const w = s.slice(i, i + L);
    if ([...w].every((ch) => letters.includes(ch))) seen.add(w);
  }
  return seen.size === total;
}

function lit(letters, L, s) {
  if ([...letters].sort().join('') !== letters || new Set(letters).size !== letters.length) throw new Error('letters must be sorted and distinct');
  if (letters.length ** L > 600000 || s.length < L) throw new Error('out of range');
  if (everyWordPresent(letters, L, s)) throw new Error(`every word is present: ${letters} ${L}`);
  return { input: `${letters}\n${L}\n${s}\n` };
}

const text = (len, pool) => Array.from({ length: len }, () => pool[r.int(0, pool.length - 1)]).join('');

// Subtask 1: |S| <= 1000.
const s1 = [
  lit('a', 1, 'b'),                          // the only word is "a" and S has no a
  lit('ab', 1, 'aaaa'),                      // b is missing
  lit('ab', 2, 'abba'),
  lit('ab', 3, 'aaabbbab'),                  // aaa aab abb bbb bba bab present: aba is the first missing
  lit('xyz', 2, 'xxyxzyyzz'),                // every pair except zx
  lit('ab', 2, 'aacabcbb'),                  // c is not in the set; ba never appears
  lit('abcdefghij', 5, text(1000, 'abcdefghij')),
  lit('ab', 8, text(1000, 'ab')),            // 256 words, 993 places: probably some missing, checked above
  lit('abc', 6, text(1000, 'abc')),
  lit('mnopq', 3, text(1000, 'mnop')),       // q never appears
  lit('az', 8, text(1000, 'azk')),           // k is outside the set and cuts S into short pieces
  lit('a', 8, 'a'.repeat(7) + 'b' + 'a'.repeat(7)),   // never eight a's in a row
  lit('bcd', 2, text(200, 'bc') + 'a' + text(200, 'cd')),   // bd and db never touch
];

// Subtask 2.
const s2 = [
  { params: [1, 9, 6, 500000, 0, 0], label: '9 個字母，L = 6，S 長度 500000' },
  { params: [2, 10, 5, 500000, 1, 0], label: '10 個字母，L = 5，S 裡沒有最後一個字母' },
  { params: [3, 2, 8, 500000, 1, 0], label: '2 個字母，L = 8，S 只有一種字母' },
  { params: [4, 3, 8, 500000, 2, 0], label: '3 個字母，L = 8，S 全部是第一個字母' },
  { params: [5, 5, 8, 500000, 0, 0], label: '5 個字母，L = 8' },
  { params: [6, 10, 5, 500000, 3, 30], label: '10 個字母，L = 5，S 夾雜集合以外的字母' },
  { params: [7, 7, 6, 500000, 1, 100], label: '7 個字母，L = 6，一成是集合以外的字母' },
  { params: [8, 10, 1, 500000, 1, 0], label: '10 個字母，L = 1' },
  { params: [9, 4, 8, 500000, 0, 0], label: '4 個字母，L = 8' },
  { params: [10, 6, 7, 499999, 3, 5], label: '6 個字母，L = 7' },
  { params: [11, 10, 5, 8, 0, 0], label: '10 個字母，L = 5，S 只有 8 個字' },
  { params: [12, 10, 5, 90000, 4, 0], label: '10 個字母，L = 5，字典序前 90000 個字串都出現過' },
  { params: [13, 9, 6, 83000, 4, 0], label: '9 個字母，L = 6，字典序前 83000 個字串都出現過' },
  { params: [14, 5, 8, 62000, 4, 0], label: '5 個字母，L = 8，字典序前 62000 個字串都出現過' },
  { params: [15, 10, 5, 80000, 5, 0], label: '10 個字母，L = 5，每個字串中間都夾了一個集合以外的字母' },
  { params: [16, 3, 8, 6000, 5, 0], label: '3 個字母，L = 8，每個字串中間都夾了一個集合以外的字母' },
  { params: [17, 7, 6, 70000, 5, 0], label: '7 個字母，L = 6，每個字串中間都夾了一個集合以外的字母' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 80, tests: s2 }] };
