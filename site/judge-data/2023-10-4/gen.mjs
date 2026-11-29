import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20231014);

/** Checks the promises of the statement. */
function lit(k, a) {
  if (a.length < 1 || a.length > 150000 || k < 0 || k > 20) throw new Error('bad n or k');
  if (a.some((v) => !Number.isInteger(v) || v < -10000 || v > 10000)) throw new Error('bad value');
  return { input: `${a.length} ${k}\n${a.join(' ')}\n` };
}
const random = (n, k, lo, hi) => lit(k, Array.from({ length: n }, () => r.int(lo, hi)));
/** Small gains with a few big losses: where the gold cards go matters. */
const spiky = (n, k, losses) => {
  const a = Array.from({ length: n }, () => r.int(1, 100));
  for (let t = 0; t < losses; t++) a[r.int(0, n - 1)] = -r.int(5000, 10000);
  return lit(k, a);
};

// Subtask 1: k = 0, n <= 2000.
const s1 = [
  lit(0, [5]),
  lit(0, [-5]),                           // the only day is a loss: do not invest
  lit(0, [-1, -2, -3]),
  lit(0, [2, -1, 2]),                     // worth going through the loss
  lit(0, [2, -3, 2]),                     // not worth it
  lit(0, [-4, 6, -1, 7, -9, 3]),
  lit(0, Array(2000).fill(10000)),
  random(2000, 0, -10000, 10000),
  random(2000, 0, -10000, 100),           // nearly all losses
  spiky(2000, 0, 15),
];

// Subtask 2: k = 0.
const s2 = [
  { params: [1, 150000, 0, 0, 10000], label: 'n = 150000，k = 0，隨機' },
  { params: [2, 150000, 0, 1, 10000], label: 'n = 150000，k = 0，每天都虧損' },
  { params: [3, 150000, 0, 2, 10000], label: 'n = 150000，k = 0，每天都賺' },
  { params: [4, 150000, 0, 6, 10000], label: 'n = 150000，k = 0，每天都賺 10000' },
  { params: [5, 150000, 0, 3, 2], label: 'n = 150000，k = 0，偶爾大虧' },
  { params: [6, 150000, 0, 4, 10000], label: 'n = 150000，k = 0，賺賠交錯' },
  { params: [7, 150000, 0, 5, 300], label: 'n = 150000，k = 0，連續賺和連續賠交替' },
  { params: [8, 149999, 0, 0, 5], label: 'n = 149999，k = 0，數值很小' },
];

// Subtask 3.
const s3 = [
  lit(1, [-5]),                           // skip the only day, or do not invest: 0 either way
  lit(20, [-1, -2, -3]),
  lit(1, [3, -10, 4, -10, 5]),            // one card: 3 + 4 or 4 + 5
  lit(2, [3, -10, 4, -10, 5]),
  lit(1, [5, -1, -1, 5]),                 // skipping one loss and taking the other
  lit(1, [10, -5, 10, -100, 1]),          // the card belongs on -5; the biggest loss is best left outside
  lit(1, [-100, 5, -3, 5]),
  lit(2, [8, -2, 8, -2, 8, -50, -50, 1]),
  lit(2, [1, -90, 1, -90, 1, 30, -4, 30, -4, 30]),
  lit(1, [-9, 8, -1, 8, -9, 1, -100, 20]),
  lit(3, [1, -2, 1, -2, 1, -2, 1, -2, 1]),
  lit(20, Array.from({ length: 41 }, (_, i) => (i % 2 ? -10000 : 1))),    // exactly enough cards to skip every loss
  random(2000, 5, -10000, 10000),
  spiky(2000, 4, 12),
  spiky(2000, 20, 60),
  { params: [11, 150000, 20, 0, 10000], label: 'n = 150000，k = 20，隨機' },
  { params: [12, 150000, 1, 0, 10000], label: 'n = 150000，k = 1，隨機' },
  { params: [13, 150000, 20, 1, 10000], label: 'n = 150000，k = 20，每天都虧損' },
  { params: [14, 150000, 20, 3, 1], label: 'n = 150000，k = 20，偶爾大虧' },
  { params: [15, 150000, 7, 3, 3], label: 'n = 150000，k = 7，偶爾大虧' },
  { params: [16, 150000, 20, 4, 10000], label: 'n = 150000，k = 20，賺賠交錯' },
  { params: [17, 150000, 10, 5, 4], label: 'n = 150000，k = 10，短的連賺和連賠' },
  { params: [19, 150000, 19, 0, 30], label: 'n = 150000，k = 19，數值很小' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 20, tests: s2 }, { points: 60, tests: s3 }] };
