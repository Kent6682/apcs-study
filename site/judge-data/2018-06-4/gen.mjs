import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20180614);

/** small: n <= 1000. Checks the promises of the statement. */
function lit(a) {
  if (a.length < 1 || a.length > 1000) throw new Error('bad n');
  if (a.some((v) => !Number.isInteger(v) || v < 0 || v > 1000000)) throw new Error('bad value');
  return { input: `${a.length}\n${a.join(' ')}\n` };
}
/**
 * The number of pairs out of order. The answer, or what a typical mistake would print:
 *  equal: equal values count as out of order      next: only neighbours are compared
 *  smaller: counts a_i < a_j instead
 */
function pairs(a, slip = '') {
  let count = 0;
  for (let i = 0; i < a.length; i++) {
    for (let j = i + 1; j < (slip === 'next' ? Math.min(a.length, i + 2) : a.length); j++) {
      if (slip === 'equal' ? a[i] >= a[j] : slip === 'smaller' ? a[i] < a[j] : a[i] > a[j]) count++;
    }
  }
  return count;
}
const arr = (n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));
/** A random list on which every one of the listed mistakes prints something else than the answer. */
function telling(n, top, slips) {
  for (let tries = 0; tries < 20000; tries++) {
    const a = arr(n, 0, top);
    const right = pairs(a);
    if (slips.every((slip) => pairs(a, slip) !== right)) return lit(a);
  }
  throw new Error(`no telling list for ${n} ${slips}`);
}
const ALL = ['equal', 'next', 'smaller'];

// Subtask 1: n <= 1000.
const s1 = [
  lit([5]),
  lit([3, 1, 9, 8, 9, 2]),
  lit([1, 3, 3, 8]),
  lit([9, 7, 4, 0]),
  lit([4, 4, 4, 4]),                              // equal values: 0
  lit([2, 1]),
  lit([1, 2]),
  lit([1000000, 0, 1000000, 0]),
  telling(6, 5, ALL),
  telling(10, 9, ALL),
  telling(30, 10, ALL),
  telling(100, 1000000, ['next', 'smaller']),
  telling(1000, 1000000, ['next', 'smaller']),
  telling(1000, 20, ALL),
  telling(1000, 3, ALL),
  lit(Array.from({ length: 1000 }, (_, i) => 1000 - i)),      // 499500
  lit(Array.from({ length: 1000 }, (_, i) => i)),
  telling(999, 500, ALL),
];

// Subtask 2.
const s2 = [
  { params: [1, 100000, 0, 1000000], label: 'n = 100000，隨機' },
  { params: [2, 100000, 1, 1000000], label: 'n = 100000，由大到小（答案超過 int）' },
  { params: [3, 100000, 2, 1000000], label: 'n = 100000，由小到大' },
  { params: [4, 100000, 3, 9], label: 'n = 100000，只有 0 到 9' },
  { params: [5, 100000, 3, 1], label: 'n = 100000，只有 0 和 1' },
  { params: [6, 100000, 4, 1000000], label: 'n = 100000，每 100 個一樣大，一段一段往下' },
  { params: [7, 100000, 5, 1000000], label: 'n = 100000，幾乎排好了' },
  { params: [8, 100000, 0, 300], label: 'n = 100000，重複的值很多' },
  { params: [9, 100000, 3, 0], label: 'n = 100000，全部是 0' },
  { params: [10, 99999, 0, 1000000], label: 'n = 99999，隨機' },
  { params: [11, 65536, 1, 1000000], label: 'n = 65536，由大到小' },
  { params: [12, 100000, 0, 99999], label: 'n = 100000，值在 0 到 99999' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
