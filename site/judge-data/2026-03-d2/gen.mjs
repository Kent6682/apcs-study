import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20260342);

/** dominoes: [a, b, w]. Checks the promises of the statement. */
function lit(n, dominoes) {
  const fronts = new Set(dominoes.map((d) => d[0])), backs = new Set(dominoes.map((d) => d[1]));
  if (fronts.size !== dominoes.length || backs.size !== dominoes.length) throw new Error('front or back numbers repeat');
  if (!dominoes.some((d) => d[2] > 0)) throw new Error('no positive weight');
  if (dominoes.length > n || dominoes.some((d) => d[0] < 1 || d[0] > n || d[1] < 1 || d[1] > n)) throw new Error('number out of range');
  return { input: `${n} ${dominoes.length}\n${dominoes.map((d) => d.join(' ')).join('\n')}\n` };
}

/** A line through the given numbers with the given weights (one weight per step). */
const line = (nums, weights) => weights.map((w, i) => [nums[i], nums[i + 1], w]);
/** A ring through the given numbers; weights[i] joins nums[i] to the next one, wrapping round. */
const ring = (nums, weights) => weights.map((w, i) => [nums[i], nums[(i + 1) % nums.length], w]);

const weights = (len, lo, hi) => Array.from({ length: len }, () => r.int(lo, hi));
const range = (from, len) => Array.from({ length: len }, (_, i) => from + i);

// Subtask 1: no rings.
const s1 = [
  lit(2, line([1, 2], [5])),
  lit(5, line([3, 1, 4, 2, 5], [-5, 7, -5, 7])),                        // 7 - 5 + 7 = 9 beats a single 7
  lit(5, line([3, 1, 4, 2, 5], [-9, 7, -8, 7])),                        // here a single 7 is best
  lit(6, [...line([1, 2, 3], [4, 4]), ...line([4, 5, 6], [10, -1])]),   // two lines: 8 against 10
  lit(4, line([1, 2, 3, 4], [-3, 1, -2])),                              // mostly negative: just the 1
  lit(40, line(range(1, 40), weights(39, -10, 10))),
  { params: [1, 400000, 300000, 0, -1000, 1000, 300001, 1], label: 'n = 400000，m = 300000，接成一長串' },
  { params: [2, 400000, 300000, 0, -1000, 1000, 50, 0], label: 'n = 400000，m = 300000，很多條短的直線' },
  { params: [3, 300000, 300000, 0, 1, 1000, 300000, 1], label: '一長串，權重全部是正的' },
  { params: [4, 400000, 300000, 0, -1000, 3, 300001, 1], label: '一長串，權重大多是負的' },
  { params: [5, 400000, 300000, 0, -5, 5, 3000, 0], label: '每條直線大約 1500 張，權重 −5 到 5' },
];

// Subtask 2.
const s2 = [
  lit(2, ring([1, 2], [3, 4])),                                         // a ring of two: use both
  lit(4, ring([1, 2, 3, 4], [7, -2, -10, 4])),                          // best run crosses the seam
  lit(4, ring([1, 2, 3, 4], [5, -1, 5, -100])),                         // best run does not cross the seam
  lit(3, ring([2, 3, 1], [-4, -6, 9])),                                 // one positive in a ring of negatives
  lit(5, ring([1, 2, 3, 4, 5], [2, 2, 2, 2, 2])),                       // the whole ring
  lit(7, [...ring([1, 2, 3], [5, -9, 5]), ...line([4, 5, 6, 7], [3, 3, 3])]),   // ring gives 10, line gives 9
  lit(30, ring(range(1, 30), weights(30, -10, 10))),
  { params: [11, 400000, 300000, 1, -1000, 1000, 300000, 1], label: 'n = 400000，m = 300000，接成一個大圈' },
  { params: [12, 300000, 300000, 1, -1000, 1000, 300000, 1], label: 'n = m = 300000，一個大圈' },
  { params: [13, 400000, 300000, 2, -1000, 1000, 40, 0], label: '很多小圈和短直線' },
  { params: [14, 400000, 300000, 1, -1000, 5, 1000, 0], label: '很多圈，權重大多是負的' },
  { params: [15, 400000, 300000, 2, -3, 1000, 100000, 0], label: '幾個大圈和長直線，權重大多是正的' },
  { params: [16, 400000, 300000, 1, 1, 1000, 2, 1], label: '每一圈只有兩張骨牌' },
  { params: [17, 400000, 300000, 2, -1000, 1000, 150000, 1], label: '兩大塊，各是一個圈或一長串' },
  { params: [18, 400000, 300000, 3, -1000, 1000, 300000, 1], label: '一個大圈，只有一張骨牌是負的' },
  { params: [19, 400000, 300000, 3, -1000, 1000, 1000, 0], label: '很多圈，每一圈只有一張骨牌是負的' },
  { params: [20, 400000, 300000, 3, -1000, 5, 60, 0], label: '很多小圈，每一圈只有一張骨牌是負的' },
  { params: [21, 300000, 300000, 3, -7, 1000, 300000, 1], label: '一個大圈，只有一張骨牌是 −7' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
