import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20220114);

/** small: n <= 100. Checks the promises of the statement. */
function lit(heights, widths, small = false) {
  const n = heights.length, k = widths.length;
  if (n < 1 || n > (small ? 100 : 200000) || k < 1 || k > 5000) throw new Error('bad n or k');
  if (heights.some((v) => !Number.isInteger(v) || v < 1 || v > 1000000000)) throw new Error('bad height');
  if (widths.some((v) => !Number.isInteger(v) || v < 1)) throw new Error('bad width');
  if (widths.reduce((x, y) => x + y, 0) > n) throw new Error('the posters are wider than the fence');
  return { input: `${n} ${k}\n${heights.join(' ')}\n${widths.join(' ')}\n` };
}
const arr = (n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));
/** k widths with the given sum. */
function widths(k, sum) {
  const w = Array(k).fill(1);
  for (let spare = sum - k; spare > 0; spare--) w[r.int(0, k - 1)]++;
  return w;
}
const S = (h, w) => lit(h, w, true);

// Subtask 1: n <= 100, one poster.
const s1 = [
  S([5], [1]),
  S([3, 9, 4], [1]),                      // the tallest board
  S([3, 9, 4], [3]),                      // the whole fence: the lowest board
  S([3, 9, 4], [2]),
  S([7, 7, 1, 7, 7, 7], [3]),             // the run of three is on the right
  S([9, 9, 1, 5, 5, 5], [3]),             // two tall boards are not enough: 5
  S([1000000000, 1, 1000000000], [1]),
  S([1000000000, 999999999], [2]),
  S(arr(100, 1, 1000000000), [1]),
  S(arr(100, 1, 1000000000), [100]),
  S(arr(100, 1, 1000000000), [7]),
  S(arr(100, 1, 100), [30]),
  S(arr(100, 1, 5), [3]),
  S(Array.from({ length: 100 }, (_, i) => i + 1), [40]),
  S(Array.from({ length: 100 }, (_, i) => 100 - i), [40]),
];

// Subtask 2: one poster.
const s2 = [
  lit(arr(3000, 1, 1000000000), [1500]),
  { params: [1, 200000, 1, 0, 1000000000, 1], label: 'n = 200000，一張寬 2000 的海報' },
  { params: [2, 200000, 1, 0, 1000000000, 100], label: 'n = 200000，海報和柵欄一樣寬' },
  { params: [3, 200000, 1, 0, 1000000000, 50], label: 'n = 200000，海報佔一半' },
  { params: [4, 200000, 1, 1, 1000000000, 30], label: 'n = 200000，剛好有一段夠寬的高木板' },
  { params: [5, 200000, 1, 3, 1000000000, 60], label: 'n = 200000，木板全部一樣高' },
  { params: [6, 200000, 1, 4, 1000000000, 10], label: 'n = 200000，木板由高到低' },
  { params: [7, 200000, 1, 0, 10, 0], label: 'n = 200000，海報寬 1，高度很小' },
  { params: [8, 199999, 1, 0, 1000000, 5], label: 'n = 199999' },
];

// Subtask 3.
const s3 = [
  lit([8, 2, 8, 8, 8, 2], [1, 3]),        // narrow first: 8
  lit([8, 2, 8, 8, 8, 2], [3, 1]),        // wide first: the narrow one has nowhere to go at 8
  lit([5, 5, 5, 5], [2, 2]),              // side by side
  lit([5, 5, 5, 5], [1, 1, 1, 1]),
  lit([6, 6, 6, 1, 6], [2, 1, 1]),        // the second poster uses what the first left of its run
  lit([9, 1, 9, 9, 1, 9, 9, 9], [1, 2, 3]),
  lit([9, 9, 9, 1, 9, 9, 1, 9], [1, 2, 3]),   // the same runs in the other order: 1
  lit(arr(100, 1, 30), widths(10, 40)),
  lit(arr(2000, 1, 1000000000), widths(50, 700)),
  { params: [11, 200000, 5000, 0, 1000000000, 60], label: 'n = 200000，k = 5000，隨機' },
  { params: [12, 200000, 5000, 1, 1000000000, 70], label: 'n = 200000，k = 5000，每張海報都有剛好夠寬的位置' },
  { params: [13, 200000, 5000, 2, 1000000000, 70], label: 'n = 200000，k = 5000，位置的順序和海報相反' },
  { params: [14, 200000, 300, 1, 1000000000, 90], label: 'n = 200000，k = 300，海報佔九成' },
  { params: [15, 200000, 5000, 3, 1000000000, 100], label: 'n = 200000，k = 5000，木板全部一樣高，剛好貼滿' },
  { params: [16, 200000, 5000, 0, 5, 3], label: 'n = 200000，k = 5000，海報都很窄' },
  { params: [17, 200000, 2, 1, 1000000000, 80], label: 'n = 200000，k = 2' },
  { params: [18, 200000, 5000, 4, 1000000000, 40], label: 'n = 200000，k = 5000，木板由高到低' },
  { params: [19, 200000, 37, 2, 1000, 50], label: 'n = 200000，k = 37，位置的順序相反' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 40, tests: s2 }, { points: 40, tests: s3 }] };
