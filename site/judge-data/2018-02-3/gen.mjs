import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20180213);

/** one: K = 1. Checks the promises of the statement. */
function lit(K, p, one = false) {
  if (p.length < 1 || p.length > 2000 || K < 1 || K > 29 || (one && K !== 1)) throw new Error('bad N or K');
  if (p.some((v) => !Number.isInteger(v) || v < 1) || p.reduce((a, b) => a + b, 0) > 1000000000) throw new Error('bad values');
  return { input: `${p.length} ${K}\n${p.join(' ')}\n` };
}
/**
 * The sum over all cut points. The answer, or what a typical mistake would print:
 *  later: of two equally good points the later one is taken    ends: the two ends may be cut points too
 *  deep: one level too many                                    keep: the cut point stays in both halves
 *  signed: the smallest sum, without the absolute value
 */
function total(K, p, slip = '') {
  const cut = (s, t, level) => {
    if (t - s + 1 < 3 || level > (slip === 'deep' ? K + 1 : K)) return 0;
    let best = -1, bestCost = 0;
    const from = slip === 'ends' ? s : s + 1, to = slip === 'ends' ? t : t - 1;
    for (let m = from; m <= to; m++) {
      let cost = 0;
      for (let i = s; i <= t; i++) cost += p[i] * (i - m);
      if (slip !== 'signed') cost = Math.abs(cost);
      if (best === -1 || cost < bestCost || (slip === 'later' && cost === bestCost)) { best = m; bestCost = cost; }
    }
    const k = slip === 'keep' ? 0 : 1;
    if (slip === 'keep' && (best === s || best === t)) return p[best];      // would never end otherwise
    return p[best] + cut(s, best - k, level + 1) + cut(best + k, t, level + 1);
  };
  return cut(0, p.length - 1, 1);
}
const arr = (n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));
/** A random array on which every one of the listed mistakes prints something else than the answer. */
function telling(n, K, lo, hi, slips, one = false) {
  for (let tries = 0; tries < 20000; tries++) {
    const p = arr(n, lo, hi);
    const right = total(K, p);
    if (slips.every((slip) => total(K, p, slip) !== right)) return lit(K, p, one);
  }
  throw new Error(`no telling array for ${n} ${K} ${slips}`);
}
/** Like telling, for arrays made by `make`. */
function tellingOf(make, K, slips, one = false) {
  for (let tries = 0; tries < 20000; tries++) {
    const p = make();
    const right = total(K, p);
    if (slips.every((slip) => total(K, p, slip) !== right)) return lit(K, p, one);
  }
  throw new Error(`no telling array for ${K} ${slips}`);
}
/** Small values with one heavy end (left or right). */
function heavyEnd(n, right) {
  const p = arr(n, 1, 9);
  p[right ? n - 1 : 0] = r.int(200 * n, 400 * n);
  return p;
}
/** Small values with `c` heavy ones at random places. */
function spikes(n, c) {
  const p = arr(n, 1, 5);
  for (let k = 0; k < c; k++) p[r.int(0, n - 1)] = r.int(100, 1000);
  return p;
}

// Subtask 1: K = 1.
const s1 = [
  lit(1, [5], true),                         // too short to cut: 0
  lit(1, [5, 6], true),                      // 0
  lit(1, [1, 9, 1], true),                   // only the middle can be the cut point
  lit(1, [2, 4, 1, 3, 7, 6, 9], true),
  lit(1, [5, 1, 1, 5], true),                // two equally good points: the first
  lit(1, [1, 1, 1, 1, 1, 1], true),          // between the two middle ones: the first
  lit(1, [100, 1, 1, 1, 1], true),           // the best point would be the left end; it has to be the second
  lit(1, [1, 1, 1, 1, 100], true),
  telling(6, 1, 1, 9, ['deep', 'signed'], true),
  telling(10, 1, 1, 5, ['deep', 'signed'], true),
  telling(40, 1, 1, 3, ['later', 'deep', 'signed'], true),
  telling(8, 1, 1, 2, ['later', 'deep'], true),
  telling(12, 1, 1, 2, ['later'], true),
  telling(16, 1, 1, 3, ['later', 'deep'], true),
  tellingOf(() => heavyEnd(r.int(5, 20), false), 1, ['ends'], true),   // the left end would be the best point
  tellingOf(() => heavyEnd(r.int(5, 20), true), 1, ['ends'], true),
  { params: [1, 50000, 1, 0, 20000], label: 'N = 50000，K = 1，隨機' },
  { params: [2, 50000, 1, 1, 20000], label: 'N = 50000，K = 1，全部一樣大' },
  { params: [3, 50000, 1, 2, 30000], label: 'N = 50000，K = 1，越來越大' },
  { params: [4, 50000, 1, 3, 2000], label: 'N = 50000，K = 1，有一個特別大的值' },
  { params: [5, 50000, 1, 6, 490000000], label: 'N = 50000，K = 1，重量幾乎都在最左邊' },
];

// Subtask 2.
const s2 = [
  lit(3, [2, 4, 1, 3, 7, 6, 9]),
  lit(2, [1, 1, 1, 1, 1, 1, 1]),
  lit(29, [1, 1, 1, 1, 1, 1, 1]),            // K is far more than can be used
  lit(2, [3, 3, 3]),                         // one cut; the pieces are too short for the second level
  telling(20, 2, 1, 9, ['deep', 'keep', 'signed']),
  lit(3, [90, 1, 2, 1, 1, 2, 1, 1, 70]),          // heavy ends: the best points would be the ends themselves
  telling(30, 2, 1, 4, ['later', 'deep', 'keep', 'signed']),
  lit(4, [1, 1, 300, 1, 2, 1, 1, 1, 2, 1, 1, 250, 1, 1, 1]),
  telling(60, 3, 1, 9, ['deep', 'keep', 'signed']),
  telling(200, 4, 1, 3, ['later', 'deep', 'keep', 'signed']),
  telling(500, 3, 1, 100, ['deep', 'keep', 'signed']),
  telling(50, 3, 1, 2, ['later', 'deep', 'keep']),
  telling(300, 6, 1, 3, ['later', 'deep', 'keep', 'signed']),
  tellingOf(() => spikes(40, 4), 4, ['ends', 'deep', 'keep']),
  tellingOf(() => spikes(200, 10), 8, ['ends', 'later', 'deep', 'keep', 'signed']),
  { params: [11, 50000, 29, 0, 20000], label: 'N = 50000，K = 29，隨機' },
  { params: [12, 50000, 29, 1, 20000], label: 'N = 50000，K = 29，全部一樣大' },
  { params: [13, 50000, 29, 2, 30000], label: 'N = 50000，K = 29，越來越大' },
  { params: [14, 50000, 29, 3, 2000], label: 'N = 50000，K = 29，有一個特別大的值' },
  { params: [15, 50000, 29, 4, 1000000], label: 'N = 50000，K = 29，每 1000 個有一個大的' },
  { params: [16, 50000, 5, 0, 1], label: 'N = 50000，K = 5，全部是 1' },
  { params: [17, 50000, 29, 5, 400000000], label: 'N = 50000，K = 29，兩端特別重' },
  { params: [18, 49999, 16, 1, 20000], label: 'N = 49999，K = 16，全部一樣大' },
  { params: [19, 32767, 15, 1, 7], label: 'N = 32767，K = 15：剛好切到每段剩 1 個' },
  { params: [20, 50000, 29, 6, 490000000], label: 'N = 50000，K = 29，重量幾乎都在最左邊' },
  { params: [21, 49998, 12, 1, 9], label: 'N = 49998，K = 12，全部一樣大' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
