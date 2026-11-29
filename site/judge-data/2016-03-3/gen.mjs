import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20160313);

/** The covered length. slip 'sum': adds up all lengths; 'next': only joins a segment with the one right before it (after sorting, without keeping the furthest end). */
function covered(segs, slip = '') {
  if (slip === 'sum') return segs.reduce((t, [l, rr]) => t + (rr - l), 0);
  const s = [...segs].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let total = 0, curL = s[0][0], curR = s[0][1];
  for (const [l, rr] of s.slice(1)) {
    if (l <= curR) curR = slip === 'next' ? rr : Math.max(curR, rr);
    else { total += curR - curL; curL = l; curR = rr; }
  }
  return total + (curR - curL);
}
/** sub: 1 (N < 100, coords < 1000, no overlap), 2 (N < 100, coords < 1000) or 3. Checks the promises of the statement. */
function lit(segs, sub = 2) {
  const n = segs.length;
  if (n < 1 || n >= 100) throw new Error('bad N');
  if (segs.some(([l, rr]) => !Number.isInteger(l) || !Number.isInteger(rr) || l < 0 || l > rr || rr >= (sub === 3 ? 10000000 : 1000))) throw new Error('bad segment');
  if (sub === 1 && covered(segs) !== covered(segs, 'sum')) throw new Error('subtask 1: no overlap');
  return { input: `${n}\n${segs.map((s) => s.join(' ')).join('\n')}\n` };
}
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = r.int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** n segments that do not overlap (they may touch), in a random order. */
function apart(n, maxR) {
  const cuts = new Set();
  while (cuts.size < 2 * n) cuts.add(r.int(0, maxR - 1));
  const c = [...cuts].sort((a, b) => a - b);
  return shuffle(Array.from({ length: n }, (_, i) => [c[2 * i], c[2 * i + 1]]));
}
const random = (n, maxR, maxLen) => Array.from({ length: n }, () => { const l = r.int(0, maxR - 1); return [l, Math.min(maxR - 1, l + r.int(0, maxLen))]; });
/** Random segments on which every one of the listed mistakes prints something else than the answer. */
function telling(n, maxR, maxLen, slips) {
  for (let tries = 0; tries < 50000; tries++) {
    const segs = random(n, maxR, maxLen);
    const right = covered(segs);
    if (slips.every((slip) => covered(segs, slip) !== right)) return lit(segs);
  }
  throw new Error(`no telling segments for ${n}`);
}

// Subtask 1: no overlap.
const s1 = [
  lit([[120, 120]], 1),
  lit([[0, 999]], 1),
  lit([[5, 6], [1, 2], [8, 9]], 1),
  lit([[10, 20], [0, 10], [20, 30]], 1),           // they touch end to end
  lit([[5, 5], [8, 8]], 1),
  lit(apart(10, 1000), 1),
  lit(apart(50, 1000), 1),
  lit(apart(99, 1000), 1),
  lit(apart(99, 400), 1),
  lit(apart(30, 100), 1),
];

// Subtask 2.
const s2 = [
  lit([[160, 180], [150, 200], [280, 300], [300, 330], [190, 210]]),
  lit([[1, 4], [6, 9], [3, 7], [12, 15]]),
  lit([[0, 10], [2, 3], [10, 20]]),                // one inside another: the end must not move back
  lit([[0, 100], [10, 20], [30, 40], [90, 95]]),
  lit([[7, 9], [7, 9], [7, 9]]),                   // the same segment three times
  lit([[0, 999], [0, 999]]),
  telling(10, 100, 30, ['sum', 'next']),
  telling(30, 300, 60, ['sum', 'next']),
  telling(99, 1000, 100, ['sum', 'next']),
  telling(99, 1000, 30, ['sum', 'next']),
  telling(99, 1000, 500, ['sum', 'next']),
  telling(60, 200, 40, ['sum', 'next']),
  telling(99, 1000, 8, ['sum']),
];

// Subtask 3.
const s3 = [
  lit([[0, 9999999]], 3),
  lit([[0, 5000000], [4999999, 9999999], [1, 2]], 3),
  { params: [1, 9999, 10000000, 2000, 0], label: 'N = 9999，隨機，短線段' },
  { params: [2, 9999, 10000000, 2000000, 0], label: 'N = 9999，隨機，長線段' },
  { params: [3, 9999, 10000000, 1000, 1], label: 'N = 9999，線段頭尾相接' },
  { params: [4, 4999, 10000000, 0, 2], label: 'N = 4999，一層包一層' },
  { params: [5, 9999, 10000000, 1500, 3], label: 'N = 9999，一條接一條地重疊' },
  { params: [6, 9999, 10000000, 3000000, 4], label: 'N = 9999，大多是長度 0 的線段' },
  { params: [7, 9999, 10000000, 10000000, 0], label: 'N = 9999，很長的線段（總長超過 int）' },
  { params: [8, 9999, 30000, 10, 0], label: 'N = 9999，擠在 0 到 30000 之間' },
  { params: [9, 9998, 10000000, 100000, 0], label: 'N = 9998，隨機' },
  { params: [10, 9999, 10000000, 20, 0], label: 'N = 9999，很短的線段，幾乎不重疊' },
  { params: [11, 9999, 10000000, 1000, 5], label: 'N = 9999，每條都幾乎蓋滿整條線' },
  { params: [12, 9999, 10000000, 2000000, 5], label: 'N = 9999，每條都蓋住大半條線' },
  { params: [13, 9999, 10000000, 10000000, 0], label: 'N = 9999，很長的線段' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 40, tests: s2 }, { points: 30, tests: s3 }] };
