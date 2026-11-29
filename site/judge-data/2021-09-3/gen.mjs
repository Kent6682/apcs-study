import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20210913);

/** small: every number is in 1..n (subtask 1). Checks the promises of the statement. */
function lit(a, small = false) {
  const n = a.length;
  if (n < 1 || n > 300000) throw new Error(`bad n ${n}`);
  if (new Set(a).size !== n) throw new Error('two equal numbers');
  if (a.some((v) => !Number.isInteger(v) || v < 1 || v > (small ? n : 10000000))) throw new Error('number out of range');
  return { input: `${n}\n${a.join(' ')}\n` };
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const perm = (n) => shuffle(Array.from({ length: n }, (_, i) => i + 1));
/** n different numbers up to max, in random order. */
function distinct(n, max) {
  const set = new Set();
  while (set.size < n) set.add(r.int(1, max));
  return shuffle([...set]);
}
/**
 * The lucky number. The answer, or what a typical mistake would print:
 *  tieLeft: equal sums go to the left      count: compares how many numbers are on each side
 */
function lucky(a, slip = '') {
  let lo = 0, hi = a.length - 1;
  while (lo < hi) {
    let m = lo;
    for (let i = lo; i <= hi; i++) if (a[i] < a[m]) m = i;
    let left = 0, right = 0;
    for (let i = lo; i < m; i++) left += slip === 'count' ? 1 : a[i];
    for (let i = m + 1; i <= hi; i++) right += slip === 'count' ? 1 : a[i];
    if (left > right || (slip === 'tieLeft' && left === right)) hi = m - 1;
    else lo = m + 1;
  }
  return a[lo];
}
/** A random list from `make` on which every one of the listed mistakes prints something else than the answer. */
function telling(make, slips, small = false) {
  for (let tries = 0; tries < 200000; tries++) {
    const a = make();
    const right = lucky(a);
    if (slips.every((slip) => lucky(a, slip) !== right)) return lit(a, small);
  }
  throw new Error(`no telling list for ${slips}`);
}
const S = (a) => lit(a, true);

// Subtask 1: the numbers are 1..n in some order.
const s1 = [
  S([1]),
  S([1, 2]),                      // the smallest is on the left, nothing beside it: go right
  S([2, 1]),                      // on the right: the left side has 2
  S([2, 1, 3]),
  S([3, 1, 2]),
  S([1, 2, 3, 4, 5]),
  S([5, 4, 3, 2, 1]),
  S([3, 5, 1, 2, 6, 4]),          // 8 against 12, then nothing against 10, then 6 against nothing
  telling(() => perm(7), ['tieLeft'], true),
  telling(() => perm(9), ['tieLeft', 'count'], true),
  telling(() => perm(12), ['tieLeft', 'count'], true),
  telling(() => perm(30), ['count'], true),
  telling(() => perm(100), ['count'], true),
  telling(() => perm(2000), ['count'], true),
  { params: [1, 300000, 0, 1], label: 'n = 300000，隨機排列' },
  { params: [2, 300000, 1, 1], label: 'n = 300000，由小到大' },
  { params: [3, 300000, 2, 1], label: 'n = 300000，由大到小' },
  { params: [4, 300000, 3, 1], label: 'n = 300000，兩頭小、中間大' },
  { params: [6, 300000, 5, 1], label: 'n = 300000，最小的輪流出現在兩端' },
  { params: [7, 299999, 0, 1], label: 'n = 299999，隨機排列' },
  { params: [8, 300000, 6, 1], label: 'n = 300000，左邊數字少但總和大' },
  { params: [9, 300000, 7, 1], label: 'n = 300000，右邊數字少但總和大' },
  { params: [10, 299997, 8, 1], label: 'n = 299997，最小的在正中間，兩邊總和相等' },
];

// Subtask 2.
const s2 = [
  lit([10000000]),
  lit([2, 9, 1, 11, 20]),         // 11 on the left against 31 on the right
  lit([6, 5, 1, 4, 7]),           // 11 against 11: the right side
  lit([9999999, 1, 10000000]),
  telling(() => distinct(8, 12), ['tieLeft', 'count']),
  telling(() => distinct(10, 100), ['count']),
  telling(() => distinct(1000, 10000000), ['count']),
  { params: [11, 300000, 0, 33], label: 'n = 300000，號碼到 10^7，隨機' },
  { params: [12, 300000, 1, 33], label: 'n = 300000，號碼到 10^7，由小到大' },
  { params: [13, 300000, 2, 33], label: 'n = 300000，號碼到 10^7，由大到小' },
  { params: [14, 300000, 3, 33], label: 'n = 300000，號碼到 10^7，兩頭小、中間大' },
  { params: [15, 300000, 5, 33], label: 'n = 300000，號碼到 10^7，最小的輪流出現在兩端' },
  { params: [17, 300000, 0, 2], label: 'n = 300000，號碼到 60 萬' },
  { params: [18, 123457, 0, 80], label: 'n = 123457' },
  { params: [19, 300000, 6, 33], label: 'n = 300000，左邊數字少但總和大' },
  { params: [20, 300000, 7, 30], label: 'n = 300000，右邊數字少但總和大' },
  { params: [21, 299997, 8, 33], label: 'n = 299997，最小的在正中間，兩邊總和相等' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 50, tests: s1 }, { points: 50, tests: s2 }] };
