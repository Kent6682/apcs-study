import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20200713);

/** small: n, m <= 100. Checks the promises of the statement. */
function lit(p, q, small = false) {
  const n = p.length, m = q.length;
  if (n < 1 || n > (small ? 100 : 200000) || m < 1 || m > (small ? 100 : 20000)) throw new Error('bad n or m');
  if (p.some((v) => !Number.isInteger(v) || v < 1)) throw new Error('bad room value');
  const sum = p.reduce((x, y) => x + y, 0);
  if (sum > 1000000000) throw new Error('the rooms add up to more than 10^9');
  if (q.some((v) => !Number.isInteger(v) || v < 1 || v > sum)) throw new Error('a task asks for more than one lap gives');
  return { input: `${n} ${m}\n${p.join(' ')}\n${q.join(' ')}\n` };
}
const arr = (n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));
const total = (p) => p.reduce((x, y) => x + y, 0);
/** Rooms at random, tasks at random up to the whole sum. */
function random(n, m, maxP, small = false) {
  const p = arr(n, 1, maxP);
  return lit(p, arr(m, 1, total(p)), small);
}
const S = (p, q) => lit(p, q, true);

// Subtask 1: n, m <= 100.
const s1 = [
  S([5], [5]),                              // one room: always back in it
  S([5], [1, 5, 3]),
  S([1, 2, 3], [1]),                        // enough in the first room: on to room 1
  S([1, 2, 3], [6]),                        // a whole lap: back to room 0
  S([1, 2, 3], [3, 3]),                     // rooms 0 and 1, then room 2 alone: back to 0
  S([1, 2, 3], [4]),                        // 1 + 2 is not enough: three rooms
  S([4, 4, 4, 4], [4, 4, 4, 4, 4]),
  S([9, 1, 1, 1, 1], [10, 10, 10]),         // the second and third tasks run past the last room
  S([10, 1, 1], [11, 2, 10]),
  S(Array(100).fill(1), Array(100).fill(100)),      // a full lap every time
  S(Array(100).fill(1), Array(100).fill(99)),       // one room short of a lap every time
  S(Array(100).fill(1), Array(100).fill(1)),
  random(100, 100, 100, true),
  random(100, 100, 10000000, true),
  random(100, 100, 3, true),
  random(7, 100, 50, true),
  random(100, 3, 1000, true),
];

// Subtask 2.
const s2 = [
  random(2000, 2000, 1000),
  { params: [1, 200000, 20000, 0, 5000], label: 'n = 200000，m = 20000，隨機' },
  { params: [2, 200000, 20000, 1, 1], label: 'n = 200000，每間 1 點，每個任務將近一整圈' },
  { params: [3, 200000, 20000, 2, 5000], label: 'n = 200000，每個任務都剛好一整圈' },
  { params: [4, 200000, 20000, 3, 5000], label: 'n = 200000，每個任務只要 1 點' },
  { params: [5, 200000, 20000, 4, 0], label: 'n = 200000，幾乎所有點數都在同一間' },
  { params: [6, 200000, 20000, 5, 5000], label: 'n = 200000，任務一大一小交錯' },
  { params: [7, 199999, 20000, 0, 1], label: 'n = 199999，每間 1 點' },
  { params: [8, 3, 20000, 0, 300000000], label: 'n = 3，m = 20000' },
  { params: [9, 200000, 1, 0, 5000], label: 'n = 200000，只有一個任務' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 80, tests: s2 }] };
