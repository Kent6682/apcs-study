import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20260613);

function test(pb, pm, d, pt, days) {
  if (d > Math.min(pb, pm)) throw new Error('D too large');
  return { input: `${pb} ${pm} ${d} ${pt}\n${days.length}\n${days.map((day) => `${day.length}\n${day.join(' ')}`).join('\n')}\n` };
}

/** p is the chance that a ride uses the same vehicle as the one before. */
const rides = (k, p) => {
  const day = [r.int(1, 2)];
  for (let i = 1; i < k; i++) day.push(r.next() < p ? day[i - 1] : 3 - day[i - 1]);
  return day;
};

// Subtask 1: one day with exactly five rides.
const s1 = [
  test(10, 20, 5, 60, [[1, 2, 1, 2, 1]]),      // 10 + 15 + 5 + 15 + 5 = 50: single fares win
  test(10, 20, 5, 50, [[1, 2, 1, 2, 1]]),      // tie: the day pass is chosen
  test(10, 20, 5, 49, [[1, 2, 1, 2, 1]]),
  test(30, 30, 0, 149, [[2, 2, 1, 1, 2]]),     // no transfer discount at all
  test(8, 12, 8, 100, [[1, 2, 1, 2, 1]]),      // the discount makes every second bus ride free
  test(25, 40, 10, 10000, [[2, 2, 2, 2, 2]]),  // same vehicle all day: no discount
  test(25, 40, 10, 1, [[1, 1, 2, 2, 1]]),
  test(10000, 10000, 10000, 9999, [[1, 2, 2, 1, 1]]),
  test(r.int(5, 50), r.int(5, 50), 5, r.int(60, 200), [rides(5, 0.5)]),
];

// Subtask 2.
const s2 = [
  // The last ride of one day and the first ride of the next differ; no discount may carry over.
  test(10, 10, 10, 15, [[1], [2], [1], [2], [1]]),
  test(20, 30, 10, 45, [[1, 1], [2, 1], [2], [1, 2, 2]]),
  test(15, 25, 5, 60, Array.from({ length: 30 }, () => rides(r.int(1, 6), 0.5))),
  test(12, 18, 6, 70, Array.from({ length: 100 }, () => rides(r.int(1, 9), 0.3))),
  test(7, 9, 7, 30, Array.from({ length: 100 }, () => rides(r.int(1, 12), 0.2))),
  test(100, 150, 50, 1000, Array.from({ length: 100 }, () => rides(r.int(1, 15), 0.6))),
  test(3, 5, 3, 2500, Array.from({ length: 6 }, () => rides(1000, 0.5))),   // long days, close to the pass price
  test(10000, 10000, 0, 10000, Array.from({ length: 100 }, () => rides(r.int(1, 3), 0.5))),
  test(1, 1, 1, 1, Array.from({ length: 100 }, () => rides(r.int(1, 4), 0.5))),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
