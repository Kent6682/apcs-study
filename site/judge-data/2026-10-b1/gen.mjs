import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261011);

/** Builds a test from a hidden map y (0-based rows of numbers) and surveys [r, c, s, t] (1-based centre). */
function test(y, surveys) {
  const R = y.length, C = y[0].length;
  const lines = [`${R} ${C}`, `${surveys.length}`];
  for (const [cr, cc, s, t] of surveys) {
    lines.push(`${cr} ${cc} ${s} ${t}`);
    for (let i = cr - s; i <= cr + s; i++) {
      const row = [];
      for (let j = cc - t; j <= cc + t; j++) {
        if (i < 1 || i > R || j < 1 || j > C) {
          row.push(-1);
          continue;
        }
        let x = y[i - 1][j - 1];
        if (i === 1 || i === R) x += 1;
        if (i === cr && j === cc) x *= 2;
        row.push(x);
      }
      lines.push(row.join(' '));
    }
  }
  return { input: lines.join('\n') + '\n' };
}

const map = (R, C, max) => Array.from({ length: R }, () => Array.from({ length: C }, () => r.int(0, max)));
const surveys = (R, C, K, smax, tmax) => Array.from({ length: K }, () => [r.int(1, R), r.int(1, C), r.int(0, smax), r.int(0, tmax)]);

// Subtask 1: one row, and every survey has s = 0.
const s1 = [
  test([[0]], [[1, 1, 0, 0]]),                              // value 0 on a 1 x 1 map: reported as 2
  test([[5, 0, 9]], [[1, 2, 0, 0]]),                        // only the centre is surveyed
  test([[5, 0, 9]], [[1, 1, 0, 1], [1, 3, 0, 1]]),          // the middle cell is seen twice, never as centre
  test([[3, 1, 4, 1, 5, 9, 2, 6]], [[1, 1, 0, 10]]),        // reaches far outside the map on both sides
  test([[10000, 0, 10000, 0]], [[1, 2, 0, 1], [1, 3, 0, 1], [1, 4, 0, 0]]),
  test(map(1, 30, 50), surveys(1, 30, 6, 0, 3)),
  test(map(1, 100, 10000), surveys(1, 100, 50, 0, 10)),
  test(map(1, 100, 1), surveys(1, 100, 20, 0, 2)),          // values 0 and 1: easy to confuse with "not surveyed"
  test(map(1, 100, 10000), surveys(1, 100, 3, 0, 1)),       // most cells stay unknown
];

// Subtask 2.
const s2 = [
  test(map(3, 3, 9), [[2, 2, 1, 1]]),                       // one survey covering the whole map
  test(map(2, 4, 20), [[1, 1, 1, 1], [2, 4, 1, 1]]),        // both rows are border rows
  test(map(5, 5, 100), [[3, 3, 0, 2], [3, 3, 2, 0], [1, 1, 0, 0], [5, 5, 0, 0]]),
  test(map(6, 1, 30), [[1, 1, 10, 0], [6, 1, 2, 3]]),       // a single column
  test(map(12, 12, 1), surveys(12, 12, 8, 3, 3)),
  // The answer must stay under 32 KB (see gen-tests.mjs), so the largest maps
  // use one-digit values and maps with large values are 70 x 70.
  { params: [1, 70, 70, 50, 10, 10, 10000, 0], label: '70 × 70，探勘 50 次，範圍最大' },
  { params: [2, 70, 70, 50, 10, 10, 10000, 1], label: '70 × 70，中心大多靠近地圖邊緣' },
  { params: [3, 100, 100, 50, 3, 3, 1, 0], label: '100 × 100，寶藏價值只有 0 和 1' },
  { params: [7, 100, 100, 50, 10, 10, 9, 0], label: '100 × 100，寶藏價值 0 到 9，範圍最大' },
  { params: [8, 100, 100, 50, 10, 10, 9, 1], label: '100 × 100，寶藏價值 0 到 9，中心靠近邊緣' },
  { params: [4, 2, 100, 50, 10, 10, 10000, 0], label: '2 × 100：兩列都是最上或最下的列' },
  { params: [5, 100, 3, 50, 10, 10, 10000, 1], label: '100 × 3' },
  { params: [6, 40, 40, 50, 10, 10, 10000, 0], label: '40 × 40，同一格會被探勘很多次' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
