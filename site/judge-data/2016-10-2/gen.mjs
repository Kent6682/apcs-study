import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20161012);

/** groups: N rows of M numbers. width: the M the subtask asks for (0 = any). Checks the promises of the statement. */
function lit(groups, width = 0) {
  const n = groups.length, m = groups[0].length;
  if (n < 1 || n > 20 || m < 1 || m > 20 || (width && m !== width)) throw new Error('bad N or M');
  if (groups.some((g) => g.length !== m || g.some((v) => !Number.isInteger(v) || v < 1 || v > 256))) throw new Error('bad number');
  return { input: `${n} ${m}\n${groups.map((g) => g.join(' ')).join('\n')}\n` };
}
/**
 * What is printed. The answer, or what a typical mistake would print:
 *  reversed: checks whether S divides the number      all: every number of the table that divides S
 *  unique: a chosen number is printed only once        zero: prints 0 instead of -1
 */
function report(groups, slip = '') {
  const chosen = groups.map((g) => Math.max(...g));
  const s = chosen.reduce((a, b) => a + b, 0);
  let list = chosen.filter((v) => (slip === 'reversed' ? v % s === 0 : s % v === 0));
  if (slip === 'all') list = groups.flat().filter((v) => s % v === 0);
  if (slip === 'unique') list = [...new Set(list)];
  return `${s}\n${list.length > 0 ? list.join(' ') : slip === 'zero' ? '0' : '-1'}`;
}
const table = (n, m, lo, hi) => Array.from({ length: n }, () => Array.from({ length: m }, () => r.int(lo, hi)));
/** A random table on which every one of the listed mistakes prints something else than the answer. */
function telling(n, m, lo, hi, slips, width = 0) {
  for (let tries = 0; tries < 200000; tries++) {
    const g = table(n, m, lo, hi);
    const right = report(g);
    if (slips.every((slip) => report(g, slip) !== right)) return lit(g, width);
  }
  throw new Error(`no telling table for ${n} ${m} ${slips}`);
}
/** A random table where no chosen number divides the sum. */
function none(n, m, lo, hi, width = 0) {
  for (let tries = 0; tries < 200000; tries++) {
    const g = table(n, m, lo, hi);
    if (report(g).endsWith('-1')) return lit(g, width);
  }
  throw new Error('no table without a divisor');
}

// Subtask 1: M = 1.
const s1 = [
  lit([[7]], 1),                              // one number: it divides itself
  lit([[3], [3], [6], [6]], 1),
  lit([[5], [7]], 1),                         // -1
  lit([[256], [256]], 1),
  telling(5, 1, 1, 12, ['unique'], 1),
  telling(20, 1, 1, 30, ['unique'], 1),
  telling(20, 1, 1, 256, ['reversed'], 1),
  none(20, 1, 100, 256, 1),
  none(3, 1, 2, 9, 1),
];

// Subtask 2: M = 2.
const s2 = [
  lit([[1, 5], [6, 4], [1, 1]], 2),
  lit([[5, 7], [3, 4]], 2),
  lit([[1, 4], [10, 2], [1, 2]], 2),
  telling(4, 2, 1, 9, ['reversed', 'all'], 2),
  telling(10, 2, 1, 20, ['reversed', 'all', 'unique'], 2),
  telling(20, 2, 1, 40, ['reversed', 'all', 'unique'], 2),
  telling(20, 2, 1, 256, ['reversed', 'all'], 2),
  none(20, 2, 50, 256, 2),
  none(6, 2, 2, 30, 2),
  telling(20, 2, 1, 3, ['all', 'unique'], 2),
];

// Subtask 3.
const s3 = [
  lit([[6, 3, 2], [2, 7, 9], [4, 7, 1], [9, 5, 3]]),
  lit([[2, 8, 3], [4, 1, 4], [6, 6, 12]]),
  lit(Array.from({ length: 20 }, () => Array(20).fill(256))),      // 5120; every 256 divides it
  lit(Array.from({ length: 20 }, () => Array(20).fill(1))),
  telling(5, 5, 1, 12, ['reversed', 'all', 'unique']),
  telling(20, 20, 1, 256, ['reversed', 'all']),
  telling(20, 20, 1, 30, ['reversed', 'all', 'unique']),
  telling(12, 20, 1, 60, ['reversed', 'all', 'unique']),
  telling(20, 7, 1, 256, ['reversed', 'all']),
  telling(1, 20, 1, 256, ['all']),
  none(20, 20, 1, 256),
  none(7, 13, 1, 100),
  none(2, 20, 1, 256),
  telling(20, 3, 1, 8, ['all', 'unique']),
];

export default { subtasks: [{ points: 20, tests: s1 }, { points: 30, tests: s2 }, { points: 50, tests: s3 }] };
