import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20220113);

/** limit 1: m <= 100 and lengths 10 or 20; limit 2: lengths 10 or 20. Checks the promises of the statement. */
function lit(words, limit = 3) {
  const m = words.length;
  if (m < 1 || m > 50000) throw new Error(`bad m ${m}`);
  if (new Set(words).size !== m) throw new Error('two sticks are the same');
  for (const w of words) {
    if (!/^[a-z]{1,100}$/.test(w)) throw new Error(`bad string ${w}`);
    if (limit < 3 && w.length !== 10 && w.length !== 20) throw new Error(`length ${w.length} in a subtask of 10s and 20s`);
  }
  if (limit === 1 && m > 100) throw new Error('too many for subtask 1');
  return { input: `${m}\n${words.join('\n')}\n` };
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const word = (len, letters = 26) => Array.from({ length: len }, () => String.fromCharCode(97 + r.int(0, letters - 1))).join('');

/**
 * m sticks of length 10 or 20 over `letters` letters. A share `pairs` of them
 * are made as T and A + T + A; some of the rest are near misses.
 */
function tens(m, letters, pairs) {
  const set = new Set();
  let guard = 0;
  while (set.size < m && guard++ < 100000) {
    const t = word(10, letters), a = word(5, letters);
    const kind = r.next();
    if (kind < pairs && set.size + 2 <= m) {
      set.add(t);
      set.add(a + t + a);
    } else if (kind < pairs + 0.15 && set.size + 2 <= m) {
      const b = a.slice(0, 4) + (a[4] === 'a' ? 'b' : 'a');      // the ends differ in the last letter
      set.add(t);
      set.add(a + t + b);
    } else if (kind < pairs + 0.3) set.add(a + t + a);           // the middle is not in the tube
    else set.add(word(r.int(0, 1) ? 10 : 20, letters));
  }
  return shuffle([...set]);
}

// Subtask 1: at most 100 sticks, lengths 10 or 20.
const s1 = [
  lit(['abcdeabcde'], 1),                                           // one stick: no pair
  lit(['aaaaaaaaaa', 'aaaaaaaaaaaaaaaaaaaa'], 1),                   // a^10 and a^20
  lit(['abcdefghij', 'xyzuvabcdefghijxyzuv'], 1),                   // the middle of the long one
  lit(['abcdefghij', 'xyzuvabcdefghijxyzuw'], 1),                   // the ends differ in the last letter
  lit(['abcdefghij', 'abcdefghijabcdefghij'], 1),                   // the short one twice is the long one, but that is not a pair
  lit(['ababababab', 'abababababababababab', 'bababababa', 'babababababababababa'], 1),
  lit(tens(100, 26, 0.5), 1),
  lit(tens(100, 26, 0.3), 1),
  lit(tens(100, 2, 0.4), 1),
  lit(tens(100, 1 + 1, 0.1), 1),
  lit(tens(99, 3, 0.6), 1),
  lit(tens(30, 26, 0.5), 1),
];

// Subtask 2: lengths 10 or 20.
const s2 = [
  lit(tens(2000, 26, 0.4), 2),
  lit(tens(3000, 2, 0.3), 2),
  { params: [1, 50000, 0, 26, 400, 20], label: 'm = 50000，長度 10 和 20，四成是配好的' },
  { params: [2, 50000, 0, 26, 700, 20], label: 'm = 50000，長度 10 和 20，七成是配好的' },
  { params: [3, 50000, 0, 2, 300, 20], label: 'm = 50000，只有 a 和 b 兩種字母' },
  { params: [4, 50000, 0, 3, 100, 20], label: 'm = 50000，三種字母，配好的很少' },
  { params: [5, 50000, 0, 26, 0, 20], label: 'm = 50000，沒有刻意配對' },
  { params: [6, 49999, 0, 4, 500, 20], label: 'm = 49999，四種字母' },
];

// Subtask 3.
const s3 = [
  lit(['a']),
  lit(['a', 'aa', 'aaa', 'aaaa', 'aaaaa', 'aaaaaa']),               // 1+3, 1+5, 2+4, 2+6, 3+5, 4+6
  lit(['piep', 'ie', 'foo', 'bar', 'p', 'iepiepi']),
  lit(['abab', 'ab', 'ba', 'baba', 'a', 'b', 'aba', 'bab']),
  lit(Array.from({ length: 100 }, (_, i) => 'z'.repeat(i + 1))),    // z, zz, ..., z^100
  lit(['x'.repeat(100), 'x'.repeat(98), 'x'.repeat(99), 'y'.repeat(100)]),
  { params: [11, 50000, 1, 26, 400, 100], label: 'm = 50000，長度到 100，四成是配好的' },
  { params: [12, 50000, 1, 2, 300, 100], label: 'm = 50000，長度到 100，只有兩種字母' },
  { params: [13, 50000, 1, 26, 600, 12], label: 'm = 50000，長度到 12' },
  { params: [14, 50000, 1, 2, 500, 16], label: 'm = 50000，長度到 16，只有兩種字母' },
  { params: [15, 50000, 2, 2, 0, 100], label: '一串 a 接一串 b：自然形成很多對' },
  { params: [17, 50000, 1, 3, 200, 60], label: 'm = 50000，長度到 60，三種字母' },
  { params: [18, 50000, 1, 26, 0, 100], label: 'm = 50000，沒有刻意配對' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 20, tests: s2 }, { points: 60, tests: s3 }] };
