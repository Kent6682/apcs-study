import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20210114);

/** points: [x, y]. limit 1: n <= 100, coordinates <= 100; limit 2: n <= 1000. Checks the promises of the statement. */
function lit(points, limit = 3) {
  const n = points.length;
  const maxN = limit === 1 ? 100 : limit === 2 ? 1000 : 200000, maxC = limit === 1 ? 100 : 10000000;
  if (n < 1 || n > maxN) throw new Error(`bad n ${n}`);
  if (points.some(([x, y]) => !Number.isInteger(x) || !Number.isInteger(y) || x < 1 || y < 1 || x > maxC || y > maxC)) throw new Error('bad point');
  if (new Set(points.map((p) => p.join(','))).size !== n) throw new Error('two fruits at one place');
  return { input: `${n}\n${points.map((p) => p.join(' ')).join('\n')}\n` };
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
/** n different random points with coordinates in [1, maxX] and [1, maxY]. */
function random(n, maxX, maxY = maxX) {
  const set = new Set();
  while (set.size < n) set.add(`${r.int(1, maxX)},${r.int(1, maxY)}`);
  return shuffle([...set].map((p) => p.split(',').map(Number)));
}
const S = (p) => lit(p, 1);
const M = (p) => lit(p, 2);

// Subtask 1: n <= 100, coordinates up to 100.
const s1 = [
  S([[5, 5]]),
  S([[1, 2], [2, 1]]),                          // one or the other
  S([[1, 1], [2, 2]]),
  S([[3, 3], [3, 7]]),                          // straight up: both
  S([[3, 3], [7, 3]]),                          // straight right: both
  S([[1, 1], [1, 2], [2, 1], [2, 2]]),          // three of the four
  S([[1, 3], [2, 2], [3, 1], [3, 3]]),
  S([[2, 9], [3, 1], [4, 2], [5, 3], [6, 10]]),   // skipping the high one at the start gives four
  S(shuffle(Array.from({ length: 100 }, (_, i) => [i + 1, i + 1]))),         // all in a line: 100
  S(shuffle(Array.from({ length: 100 }, (_, i) => [i + 1, 100 - i]))),       // all against the direction: 1
  S(random(100, 100)),
  S(random(100, 100)),
  S(random(100, 10)),                           // every place of a 10 x 10 square
  S(random(100, 3, 100)),                       // three columns
  S(random(100, 100, 3)),                       // three rows
  S(random(37, 20)),
];

// Subtask 2: n <= 1000.
const s2 = [
  M(random(1000, 10000000)),
  M(random(1000, 10000000)),
  M(random(1000, 40)),
  M(random(1000, 5, 10000000)),
  M(random(1000, 10000000, 5)),
  M(shuffle(Array.from({ length: 1000 }, (_, i) => [1 + i * 9000, 10000000 - i * 9000]))),
  M(shuffle(Array.from({ length: 1000 }, (_, i) => [1 + i * 9000, 1 + Math.floor(i / 10) * 90000 + r.int(0, 9)]))),
  M(random(999, 1000)),
];

// Subtask 3.
const s3 = [
  lit(random(3000, 10000000)),
  { params: [1, 200000, 10000000, 0, 0], label: 'n = 200000，隨機' },
  { params: [2, 200000, 10000000, 1, 0], label: 'n = 200000，全部吃得到' },
  { params: [3, 200000, 10000000, 2, 0], label: 'n = 200000，只吃得到一個' },
  { params: [4, 200000, 10000000, 3, 5], label: 'n = 200000，果實排成 5 直行' },
  { params: [5, 200000, 10000000, 4, 5], label: 'n = 200000，果實排成 5 橫列' },
  { params: [6, 200000, 10000000, 5, 400], label: 'n = 200000，400 個區塊，每塊只吃得到一個' },
  { params: [7, 200000, 10000000, 6, 10], label: 'n = 200000，大致往右上，夾雜一些亂點' },
  { params: [8, 200000, 500, 0, 0], label: 'n = 200000，座標只到 500' },
  { params: [9, 200000, 10000000, 3, 2000], label: 'n = 200000，2000 直行' },
  { params: [10, 199999, 10000000, 6, 3], label: 'n = 199999，一半是亂點' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 30, tests: s2 }, { points: 50, tests: s3 }] };
