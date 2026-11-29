import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261002);
const PRICE = [0, 50, 40, 30, 20];

// Same rules as the reference solution, used only to check that every test
// keeps the promise in the statement: the best net income is positive.
function best(d, staff) {
  let pay = 0, speed = 0, bestK = 0, bestProfit = -Infinity;
  staff.forEach(([s, w], i) => {
    pay += s;
    speed += w;
    const days = Math.ceil(d / speed);
    const profit = d * (PRICE[days] ?? 10) - pay;
    if (profit > bestProfit) {
      bestProfit = profit;
      bestK = i + 1;
    }
  });
  return { bestK, bestProfit };
}

function test(d, staff) {
  const { bestProfit } = best(d, staff);
  if (bestProfit <= 0) throw new Error(`best net income is not positive: D=${d}`);
  return { input: `${staff.length} ${d}\n${staff.map(([s, w]) => `${s} ${w}`).join('\n')}\n` };
}

const random = (n, maxS, maxW) => Array.from({ length: n }, () => [r.int(1, maxS), r.int(1, maxW)]);

// Subtask 1: N = 2.
const s1 = [
  test(300, [[1000, 100], [3000, 50]]),     // 3 days vs 2 days, tie at 8000: must answer 1
  test(500, [[4000, 500], [1, 1]]),         // one person already finishes in a day
  test(1000, [[100, 10], [200, 15]]),       // 100 days vs 40 days: both in the "5 days or more" band
  test(1000, [[3000, 200], [2000, 50]]),    // exactly 5 days vs exactly 4 days
  test(999, [[2500, 333], [2500, 666]]),    // exactly 3 days vs exactly 1 day
  test(1001, [[500, 250], [9000, 251]]),    // 5 days (one document over 4) vs 2 days
  test(100000, [[10000, 10000], [10000, 10000]]), // largest values
  test(7, [[3, 2], [5, 5]]),                // tiny numbers, 4 days vs 1 day
  test(450, [[1000, 120], [6000, 105]]),    // 3.75 days counts as 4: rounding down would make one person look best
  test(400, [[1000, 100], [4000, 50]]),     // 4 days vs 3 days, tie at 7000: must answer 1
];

// Subtask 2.
const tieChain = [[1000, 100], [2000, 50], [6000, 50], [3000, 100], [6000, 300]]; // D = 600: 5000, 9000, 9000, 12000, 12000
const s2 = [
  test(600, tieChain.slice(0, 3)),          // tie between 2 and 3 people at the top
  test(600, tieChain),                      // tie between 4 and 5 people at the top
  test(800, [[3000, 100], [3000, 100], [8000, 67], [1, 1], [8000, 132], [8000, 400]]), // best is in the middle
  test(100000, random(1000, 10000, 10000)),
  test(19000, random(1000, 300, 40)),       // days fall slowly through every price band
  test(9876, random(1000, 50, 25)),
  test(50000, Array.from({ length: 1000 }, () => [1, 50])), // every extra person costs 1: long plateau of days
  test(100000, [[9999, 1], ...random(999, 10000, 10)]),     // hiring more never pays off: answer is 1
  test(1, [[49, 1]]),                       // N = 1, net income of exactly 1
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
