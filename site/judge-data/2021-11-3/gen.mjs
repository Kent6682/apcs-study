import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20211113);

/** jobs: [l, r, w]. limit 1: n, m <= 100 and w = 1; limit 2: w = 1. Checks the promises of the statement. */
function lit(times, jobs, limit = 3) {
  const n = times.length, m = jobs.length;
  if (n < 1 || n > 200000 || m < 1 || m > 200000) throw new Error('bad n or m');
  if (times.some((v) => !Number.isInteger(v) || v < 1 || v > 100)) throw new Error('bad time');
  for (const [l, rr, w] of jobs) {
    if (l < 1 || l > rr || rr > n || w < 1 || w > 100) throw new Error(`bad job ${l} ${rr} ${w}`);
    if (limit < 3 && w !== 1) throw new Error('w must be 1 in this subtask');
  }
  if (limit === 1 && (n > 100 || m > 100)) throw new Error('too large for subtask 1');
  return { input: `${n} ${m}\n${jobs.map((j) => j.join(' ')).join('\n')}\n${times.join(' ')}\n` };
}
const arr = (n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));
function jobs(n, m, maxW, maxLen = n) {
  return Array.from({ length: m }, () => {
    const l = r.int(1, n);
    const rr = Math.min(n, l + r.int(0, maxLen - 1));
    return [l, rr, r.int(1, maxW)];
  });
}

// Subtask 1: n, m <= 100, w = 1.
const s1 = [
  lit([7], [[1, 1, 1]], 1),
  lit([5, 1], [[1, 1, 1]], 1),                       // the fast machine moves to position 1
  lit([1, 5], [[1, 1, 1]], 1),                       // it is there already
  lit([3, 3, 3], [[1, 3, 1], [1, 3, 1]], 1),
  lit([9, 1, 5, 2], [[1, 2, 1], [2, 3, 1], [2, 2, 1]], 1),   // position 2 is used three times
  lit([4, 8, 6], [[3, 3, 1], [3, 3, 1], [1, 1, 1]], 1),      // position 2 is never used: the slowest machine goes there
  lit(arr(100, 1, 100), jobs(100, 100, 1), 1),
  lit(arr(100, 1, 100), jobs(100, 100, 1, 5), 1),
  lit(arr(100, 1, 100), Array.from({ length: 100 }, () => [1, 100, 1]), 1),
  lit(arr(100, 1, 3), jobs(100, 100, 1, 30), 1),
  lit(arr(100, 1, 100), Array.from({ length: 50 }, (_, i) => [i + 1, 100 - i, 1]), 1),   // nested: the middle is the busiest
  lit(arr(37, 1, 100), jobs(37, 80, 1), 1),
];

// Subtask 2: w = 1.
const s2 = [
  lit(arr(2000, 1, 100), jobs(2000, 2000, 1), 2),
  { params: [1, 200000, 200000, 0, 1, 100], label: 'n = m = 200000，w = 1，範圍隨機' },
  { params: [2, 200000, 200000, 1, 1, 100], label: 'n = m = 200000，w = 1，每個工作的範圍很短' },
  { params: [3, 200000, 200000, 2, 1, 100], label: 'n = m = 200000，w = 1，每個工作都涵蓋全部的機器' },
  { params: [4, 200000, 200000, 3, 1, 100], label: 'n = m = 200000，w = 1，每個工作只有一台機器' },
  { params: [5, 200000, 200000, 4, 1, 100], label: 'n = m = 200000，w = 1，一層包一層' },
  { params: [6, 200000, 1, 0, 1, 100], label: 'n = 200000，只有一個工作' },
  { params: [7, 1, 200000, 0, 1, 100], label: '只有一台機器，m = 200000' },
  { params: [8, 199999, 200000, 0, 1, 2], label: 'n = 199999，機器的時間只有 1 和 2' },
];

// Subtask 3.
const s3 = [
  lit([5, 1], [[1, 1, 100], [2, 2, 1]]),             // one unit on the slow machine, 100 on the fast one
  lit([2, 9, 4], [[1, 3, 10], [2, 2, 5], [3, 3, 100]]),
  lit(arr(100, 1, 100), jobs(100, 100, 100)),
  lit(arr(3000, 1, 100), jobs(3000, 3000, 100, 400)),
  { params: [11, 200000, 200000, 0, 100, 100], label: 'n = m = 200000，範圍隨機' },
  { params: [12, 200000, 200000, 2, 100, 100], label: 'n = m = 200000，每個工作都涵蓋全部的機器' },
  { params: [13, 200000, 200000, 1, 100, 100], label: 'n = m = 200000，每個工作的範圍很短' },
  { params: [14, 200000, 200000, 4, 100, 100], label: 'n = m = 200000，一層包一層' },
  { params: [15, 200000, 200000, 3, 100, 100], label: 'n = m = 200000，每個工作只有一台機器' },
  { params: [16, 200000, 200000, 0, 100, 1], label: 'n = m = 200000，每台機器的時間都是 1' },
  { params: [17, 1000, 200000, 0, 100, 100], label: 'n = 1000，m = 200000' },
  { params: [18, 200000, 1000, 0, 100, 100], label: 'n = 200000，m = 1000' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 30, tests: s2 }, { points: 40, tests: s3 }] };
