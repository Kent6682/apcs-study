import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20230111);

/** records: [time, score]. Checks the promises of the statement. */
function lit(records) {
  const k = records.length;
  if (k < 1 || k > 6) throw new Error(`bad K ${k}`);
  if (records[0][1] === -1) throw new Error('the first submission is a severe error');
  let last = 0;
  for (const [t, s] of records) {
    if (t <= last || t > 100) throw new Error(`bad time ${t}`);
    if (!Number.isInteger(s) || s < -1 || s > 100) throw new Error(`bad score ${s}`);
    last = t;
  }
  return { input: `${k}\n${records.map((x) => x.join(' ')).join('\n')}\n` };
}

/** errorP: chance of a severe error; scores drawn from [lo, hi]. */
function random(k, errorP, lo, hi) {
  const times = new Set();
  while (times.size < k) times.add(r.int(1, 100));
  const sorted = [...times].sort((a, b) => a - b);
  return lit(sorted.map((t, i) => [t, i > 0 && r.next() < errorP ? -1 : r.int(lo, hi)]));
}

/**
 * k submissions in which the top score is reached twice (once when k is 1 or
 * there is no room) and `errors` of the others are severe errors.
 * negative: the top score is so low that the total comes out below zero.
 */
function tied(k, errors, negative = false) {
  const times = new Set();
  while (times.size < k) times.add(r.int(1, 100));
  const sorted = [...times].sort((a, b) => a - b);
  const cost = k + 2 * errors;
  const top = negative ? r.int(0, Math.max(0, cost - 1)) : r.int(Math.min(100, cost + 1), 100);
  // which submissions are errors (never the first), which two hold the top score
  const slots = Array.from({ length: k }, (_, i) => i);
  const errorAt = new Set();
  while (errorAt.size < Math.min(errors, k - 1)) errorAt.add(r.int(1, k - 1));
  const free = slots.filter((i) => !errorAt.has(i));
  const topAt = new Set([free[r.int(0, free.length - 1)]]);
  if (free.length > 1) while (topAt.size < 2) topAt.add(free[r.int(0, free.length - 1)]);
  return lit(sorted.map((t, i) => [t, errorAt.has(i) ? -1 : topAt.has(i) ? top : r.int(0, top)]));
}

// Subtask 1: three submissions.
const s1 = [
  lit([[1, 0], [2, 0], [3, 0]]),            // 0 - 3: negative, so 0
  lit([[5, 100], [6, 100], [7, 100]]),      // the same top score three times: the first one counts
  lit([[1, 50], [2, -1], [3, -1]]),
  lit([[10, 20], [20, 30], [30, 40]]),      // the top score comes last
  lit([[1, 60], [50, 90], [100, 90]]),      // reached twice: the earlier time
  lit([[1, 0], [2, -1], [3, 5]]),           // exactly 0
  tied(3, 1),
  tied(3, 1),
  tied(3, 1),
  tied(3, 0),
  tied(3, 0),
  tied(3, 1, true),
  tied(3, 1, true),
  tied(3, 0, true),
];

// Subtask 2.
const s2 = [
  lit([[100, 100]]),
  lit([[1, 0]]),                            // 0 - 1 is negative
  lit([[1, 16], [2, -1], [3, -1], [4, -1], [5, -1], [6, -1]]),    // exactly 0
  lit([[1, 15], [2, -1], [3, -1], [4, -1], [5, -1], [6, -1]]),    // one below
  lit([[10, 70], [20, 80], [30, 80], [40, 79], [50, 80], [60, -1]]),
  lit([[1, 60], [2, 50], [3, 40], [4, 30], [5, 20], [6, 10]]),
  tied(6, 2),
  tied(6, 2),
  tied(6, 1),
  tied(6, 3),
  tied(6, 4),
  tied(5, 2),
  tied(4, 1),
  tied(2, 0),
  tied(6, 3, true),
  tied(6, 1, true),
  tied(5, 2, true),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
