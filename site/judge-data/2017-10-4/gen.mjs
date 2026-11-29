import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20171014);

/** sub: 1 (N = 2, counts 1), 2 (N = 3), 3 (N <= 1000, counts 1) or 4. Checks the promises of the statement. */
function lit(w, f, sub = 4) {
  const n = w.length;
  if (n < 1 || n > 1000 || f.length !== n) throw new Error('bad N');
  if ([...w, ...f].some((v) => !Number.isInteger(v) || v < 1 || v > 1000)) throw new Error('bad value');
  if ((sub === 1 && n !== 2) || (sub === 2 && n !== 3)) throw new Error('wrong N for the subtask');
  if ((sub === 1 || sub === 3) && f.some((v) => v !== 1)) throw new Error('counts must be 1');
  return { input: `${n}\n${w.join(' ')}\n${f.join(' ')}\n` };
}
/** The energy when the items are stacked in the given order (first = top). */
function cost(w, f, order) {
  let above = 0, total = 0;
  for (const i of order) { total += above * f[i]; above += w[i]; }
  return total;
}
/**
 * The least energy. The answer, or what a typical mistake would print:
 *  light: lightest on top           often: most used on top
 *  given: the order of the input    ratio: sorted by w / f with whole-number division
 */
function least(w, f, slip = '') {
  const order = w.map((_, i) => i);
  if (slip === 'light') order.sort((a, b) => w[a] - w[b]);
  else if (slip === 'often') order.sort((a, b) => f[b] - f[a]);
  else if (slip === 'ratio') order.sort((a, b) => Math.floor(w[a] / f[a]) - Math.floor(w[b] / f[b]));
  else if (slip !== 'given') order.sort((a, b) => w[a] * f[b] - w[b] * f[a]);
  return cost(w, f, order);
}
const arr = (n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));
/** Random items on which every one of the listed mistakes prints something else than the answer. */
function telling(n, maxW, maxF, slips, sub = 4) {
  for (let tries = 0; tries < 50000; tries++) {
    const w = arr(n, 1, maxW), f = arr(n, 1, maxF);
    const right = least(w, f);
    if (slips.every((slip) => least(w, f, slip) !== right)) return lit(w, f, sub);
  }
  throw new Error(`no telling items for ${n} ${slips}`);
}
const ALL = ['light', 'often', 'given', 'ratio'];

// Subtask 1: two items, each taken once.
const s1 = [
  lit([20, 10], [1, 1], 1),
  lit([10, 20], [1, 1], 1),
  lit([7, 7], [1, 1], 1),
  lit([1, 1000], [1, 1], 1),
  lit([1000, 999], [1, 1], 1),
];

// Subtask 2: three items.
const s2 = [
  lit([3, 4, 5], [1, 2, 3], 2),
  lit([1, 1, 1], [5, 1, 3], 2),
  lit([6, 2, 4], [2, 1, 4], 2),
  lit([1000, 1000, 1000], [1000, 1000, 1000], 2),
  lit([2, 3, 6], [2, 3, 6], 2),                // all the same ratio: any order gives the same
  telling(3, 9, 9, ALL, 2),
  telling(3, 20, 20, ALL, 2),
  telling(3, 1000, 1000, ALL, 2),
  telling(3, 50, 5, ALL, 2),
  telling(3, 5, 50, ALL, 2),
];

// Subtask 3: N <= 1000, every item taken once (lightest on top is right here).
const s3 = [
  lit([5], [1], 3),
  lit([4, 3, 2, 1], [1, 1, 1, 1], 3),
  telling(10, 20, 1, ['given'], 3),
  telling(100, 1000, 1, ['given'], 3),
  telling(1000, 1000, 1, ['given'], 3),
  telling(1000, 5, 1, ['given'], 3),
  lit(Array(1000).fill(1000), Array(1000).fill(1), 3),
  lit(Array.from({ length: 1000 }, (_, i) => 1000 - i), Array(1000).fill(1), 3),
];

// Subtask 4.
const s4 = [
  telling(5, 9, 9, ALL),
  telling(30, 30, 30, ALL),
  telling(1000, 1000, 1000, ALL),
  { params: [1, 100000, 1000, 1000, 0], label: 'N = 100000，隨機' },
  { params: [2, 100000, 1000, 1000, 1], label: 'N = 100000，很多物品的重量和次數成比例' },
  { params: [3, 100000, 1000, 1000, 2], label: 'N = 100000，越重的越常用' },
  { params: [4, 100000, 1000, 1000, 3], label: 'N = 100000，全部重 1000、取用 1000 次（答案最大）' },
  { params: [5, 100000, 1000, 1, 0], label: 'N = 100000，每個只取用 1 次' },
  { params: [6, 100000, 1, 1000, 0], label: 'N = 100000，全部重 1' },
  { params: [7, 100000, 10, 10, 0], label: 'N = 100000，數字都很小' },
  { params: [8, 99999, 1000, 7, 0], label: 'N = 99999' },
  { params: [9, 100000, 37, 1000, 2], label: 'N = 100000，重量不超過 37' },
];

export default {
  genFile: 'gen.h',
  subtasks: [{ points: 10, tests: s1 }, { points: 20, tests: s2 }, { points: 45, tests: s3 }, { points: 25, tests: s4 }],
};
