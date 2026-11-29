import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20250114);
const lit = (k, x) => {
  if (2 * k > x.length) throw new Error('2k must not exceed n');
  return { input: `${x.length} ${k}\n${x.join(' ')}\n` };
};
const random = (n, k, max) => lit(k, Array.from({ length: n }, () => r.int(0, max)));

// Subtask 1: n <= 100.
const s1 = [
  lit(1, [5, 9]),                                  // one person each: nobody moves
  lit(1, [3, 3, 3]),
  lit(2, [0, 10, 20, 30]),                         // everyone is needed: 10 + 10
  lit(2, [0, 1, 50, 51, 52]),                      // the best second group is 51, 52 or 50, 51
  lit(3, [0, 0, 0, 5, 5, 5, 100]),
  lit(2, [1, 2, 3, 4]),                            // the two groups touch
  lit(3, [0, 10, 20, 21, 22, 23, 24, 34, 44]),     // the two best windows overlap; they cannot both be used
  random(100, 50, 1000000000),
  random(100, 1, 1000),
  random(100, 7, 1000000000),
  random(100, 33, 50),
  random(99, 49, 1000000000),
  random(10, 5, 9),
];

// Subtask 2.
const s2 = [
  random(2000, 300, 1000000000),
  { params: [1, 200000, 100000, 1000000000, 0], label: 'n = 200000，k = 100000，每個人都要參加' },
  { params: [2, 200000, 1, 1000000000, 0], label: 'n = 200000，k = 1' },
  { params: [3, 200000, 50000, 1000000000, 0], label: 'n = 200000，k = 50000' },
  { params: [4, 200000, 777, 1000000000, 0], label: 'n = 200000，k = 777' },
  { params: [5, 200000, 60000, 1000000000, 2], label: 'n = 200000，兩大群人相隔很遠' },
  { params: [6, 200000, 99999, 1000000000, 4], label: 'n = 200000，一半在 0、一半在 10^9' },
  { params: [7, 200000, 40000, 1000000000, 1], label: 'n = 200000，所有人在同一個位置' },
  { params: [8, 200000, 2, 1000000000, 3], label: 'n = 200000，等距排列，k = 2' },
  { params: [9, 199999, 99999, 1000000000, 0], label: 'n = 199999，k = 99999' },
  { params: [10, 200000, 100000, 1000000000, 2], label: 'n = 200000，k = 100000，兩大群人' },
  { params: [11, 200000, 3000, 100, 0], label: 'n = 200000，位置只有 0 到 100' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
