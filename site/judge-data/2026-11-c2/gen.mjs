import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261132);

const fmt = (words) => ({ input: `${words[0].length} ${words.length}\n${words.join('\n')}\n` });
const word = (n, letters) => Array.from({ length: n }, () => letters[r.int(0, letters.length - 1)]).join('');
const random = (k, n, letters) => fmt(Array.from({ length: k }, () => word(n, letters)));

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** k windows of length n cut from one random string, so long overlaps exist. */
function windows(k, n, letters, step = 1) {
  const text = word(n + (k - 1) * step, letters);
  return fmt(shuffle(Array.from({ length: k }, (_, i) => text.slice(i * step, i * step + n))));
}

const ALL = 'abcdefghijklmnopqrstuvwxyz';

// Subtask 1: k <= 2.
const s1 = [
  fmt(['abc']),
  fmt(['same', 'same']),                // identical: appears once
  fmt(['zz', 'aa']),                    // no overlap: smaller word first
  fmt(['ab', 'ba']),                    // both orders have length 3: aba beats bab
  fmt(['abcab', 'cabca']),              // overlap 4 one way, 4 the other way too
  fmt(['aab', 'baa']),                  // overlap 1 one way, 2 the other
  fmt(['xyzw', 'zwxy']),                // overlap 2 both ways: tie broken by letters
  fmt(['b', 'a']),
  fmt(['q', 'q']),
  fmt(['abababab', 'babababa']),
  fmt(['aaaaaaab', 'baaaaaaa']),        // long overlap in the unexpected direction
  random(2, 8, 'ab'),
];

// Subtask 2.
const s2 = [
  random(9, 8, ALL),                    // no overlaps: all 9! orders have the same length
  random(9, 8, 'ab'),
  random(9, 8, 'abc'),
  windows(9, 8, 'abc'),
  windows(9, 8, 'ab', 3),
  windows(9, 4, ALL, 2),
  fmt(shuffle(['aaa', 'aab', 'aba', 'abb', 'baa', 'bab', 'bba', 'bbb'])),   // every word of length 3 over a, b
  fmt(shuffle(['aa', 'ab', 'ac', 'ba', 'bb', 'bc', 'ca', 'cb', 'cc'])),     // every word of length 2 over a, b, c
  fmt(['c', 'a', 'b', 'a', 'c', 'z', 'a', 'b', 'm']),                       // single letters with repeats
  random(9, 2, 'ab'),                   // many repeats
  random(9, 5, 'ab'),
  random(7, 6, 'abc'),
  fmt(['abcd', 'bcda', 'cdab', 'dabc', 'abcd', 'bcda', 'cdab', 'dabc', 'aaaa']),
  random(9, 3, 'xyz'),
];

export default { subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
