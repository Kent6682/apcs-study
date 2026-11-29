import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20170314);

/** sub: 1 (coords <= 100, K <= 2, N <= 10), 2 (coords <= 1000, N <= 100), 3 (N <= 500) or 4. Checks the promises of the statement. */
function lit(k, p, sub = 3) {
  const n = p.length;
  const maxN = [0, 10, 100, 500, 500][sub], maxP = [0, 100, 1000, 1000000000, 1000000000][sub];
  if (n < 2 || n > maxN || k < 1 || k >= n || (sub === 1 && k > 2)) throw new Error('bad N or K');
  if (p.some((v) => !Number.isInteger(v) || v < 0 || v > maxP)) throw new Error('bad position');
  if (new Set(p).size <= k) throw new Error('not more than K different positions');
  return { input: `${n} ${k}\n${p.join(' ')}\n` };
}
/** How many stations of diameter d are needed for the sorted positions q. */
function needed(q, d) {
  let used = 0;
  for (let i = 0; i < q.length;) { used++; const reach = q[i] + d; while (i < q.length && q[i] <= reach) i++; }
  return used;
}
/**
 * The smallest diameter. The answer, or what a typical mistake would print:
 *  even: the points are cut into K groups of (nearly) equal size
 *  unsorted: the points are not sorted first      radius: the radius is printed (rounded up)
 */
function smallest(k, p, slip = '') {
  const q = slip === 'unsorted' ? [...p] : [...p].sort((a, b) => a - b);
  if (slip === 'even') {
    let worst = 0;
    for (let g = 0; g < k; g++) {
      const from = Math.floor((g * q.length) / k), to = Math.floor(((g + 1) * q.length) / k) - 1;
      if (to >= from) worst = Math.max(worst, q[to] - q[from]);
    }
    return Math.max(1, worst);
  }
  let lo = 1, hi = Math.max(1, Math.max(...q) - Math.min(...q));
  while (lo < hi) { const mid = Math.floor((lo + hi) / 2); if (needed(q, mid) <= k) hi = mid; else lo = mid + 1; }
  return slip === 'radius' ? Math.ceil(lo / 2) : lo;
}
const arr = (n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));
/** Random positions on which every one of the listed mistakes prints something else than the answer. */
function telling(n, k, maxP, slips, sub) {
  for (let tries = 0; tries < 50000; tries++) {
    const p = arr(n, 0, maxP);
    if (new Set(p).size <= k) continue;
    const right = smallest(k, p);
    if (slips.every((slip) => smallest(k, p, slip) !== right)) return lit(k, p, sub);
  }
  throw new Error(`no telling positions for ${n} ${k} ${slips}`);
}
const ALL = ['even', 'unsorted', 'radius'];

// Subtask 1.
const s1 = [
  lit(2, [5, 1, 2, 8, 7], 1),
  lit(1, [7, 5, 1, 2, 8], 1),
  lit(1, [0, 100], 1),
  lit(1, [3, 4], 1),                        // 1
  lit(2, [10, 1, 4, 12, 3, 9], 1),
  lit(1, [2, 2, 9, 5], 1),
  lit(2, [0, 0, 0, 50, 50, 100], 1),        // equal positions; 50
  telling(10, 2, 100, ALL, 1),
  telling(10, 1, 100, ['unsorted', 'radius'], 1),
  telling(8, 2, 30, ALL, 1),
  telling(10, 2, 100, ALL, 1),
];

// Subtask 2.
const s2 = [
  lit(3, [0, 100, 50, 1, 99], 2),
  telling(100, 5, 1000, ALL, 2),
  telling(100, 50, 1000, ALL, 2),
  telling(100, 1, 1000, ['unsorted', 'radius'], 2),
  telling(100, 20, 1000, ALL, 2),
  telling(60, 30, 100, ALL, 2),
  telling(100, 90, 1000, ALL, 2),
];

// Subtask 3.
const s3 = [
  telling(500, 7, 1000000000, ALL, 3),
  telling(500, 100, 1000000000, ALL, 3),
  telling(500, 499, 1000000000, ['unsorted'], 3),
  telling(500, 250, 5000, ALL, 3),
  telling(500, 2, 1000000000, ALL, 3),
  lit(1, [0, 1000000000, ...arr(498, 0, 1000000000)], 3),      // one station over everything: 10^9
];

// Subtask 4.
const s4 = [
  { params: [1, 50000, 100, 1000000000, 0], label: 'N = 50000，K = 100，隨機' },
  { params: [2, 50000, 1, 1000000000, 0], label: 'N = 50000，K = 1' },
  { params: [3, 50000, 49999, 1000000000, 0], label: 'N = 50000，K = 49999' },
  { params: [4, 50000, 25000, 1000000000, 0], label: 'N = 50000，K = 25000' },
  { params: [5, 50000, 9, 1000000000, 1], label: 'N = 50000，10 堆點，只有 9 個基地台' },
  { params: [6, 50000, 999, 1000000000, 1], label: 'N = 50000，1000 堆點，999 個基地台' },
  { params: [7, 50000, 1000, 1000000000, 2], label: 'N = 50000，等距排列' },
  { params: [8, 50000, 7, 50000, 3], label: 'N = 50000，座標是 0 到 49999' },
  { params: [9, 50000, 300, 1000000000, 4], label: 'N = 50000，很多點在同一個位置' },
  { params: [10, 50000, 3, 10, 0], label: 'N = 50000，座標只有 0 到 10' },
  { params: [11, 49999, 5000, 1000000, 0], label: 'N = 49999，K = 5000' },
  { params: [12, 50000, 40000, 100000, 0], label: 'N = 50000，K = 40000，座標不大' },
];

export default {
  genFile: 'gen.h',
  subtasks: [{ points: 10, tests: s1 }, { points: 20, tests: s2 }, { points: 20, tests: s3 }, { points: 50, tests: s4 }],
};
