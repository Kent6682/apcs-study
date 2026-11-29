import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20221011);

/** Checks the promises of the statement. */
function lit(points) {
  const n = points.length;
  if (n < 4 || n > 100) throw new Error(`bad n ${n}`);
  if (points.flat().some((v) => !Number.isInteger(v) || v < -100 || v > 100)) throw new Error('coordinate out of range');
  return { input: `${n}\n${points.map((p) => p.join(' ')).join('\n')}\n` };
}
const random = (n, lo = -100, hi = 100) => lit(Array.from({ length: n }, () => [r.int(lo, hi), r.int(lo, hi)]));
/** A walk with short steps, so that the times are close together. */
function walk(n, maxStep) {
  const points = [[r.int(-20, 20), r.int(-20, 20)]];
  while (points.length < n) {
    const [x, y] = points[points.length - 1];
    const nx = Math.max(-100, Math.min(100, x + r.int(-maxStep, maxStep)));
    const ny = Math.max(-100, Math.min(100, y + r.int(-maxStep, maxStep)));
    points.push([nx, ny]);
  }
  return lit(points);
}

// Subtask 1: four stops.
const s1 = [
  lit([[0, 0], [1, -1], [4, -6], [5, -5]]),          // 2, 8, 2: x goes up while y goes down
  lit([[0, 0], [9, 0], [9, 1], [5, 1]]),             // 9, 1, 4: the largest first, the smallest in the middle
  lit([[0, 0], [2, 1], [4, 2], [9, 9]]),             // 3, 3, 12: the largest last
  lit([[5, -5], [0, 0], [-4, 4], [-5, 5]]),          // 10, 8, 2: getting smaller
  lit([[1, 4], [2, 3], [3, 2], [4, 1]]),             // 2 every time, with the differences cancelling out
  lit([[-100, -100], [100, 100], [-100, -100], [100, 100]]),   // 400 every time
  lit([[3, 3], [3, 3], [8, 3], [8, 3]]),             // two stops at the same place: 0
  lit([[-7, 4], [-7, -9], [6, -9], [6, 4]]),         // only one coordinate changes each time
  lit([[10, 0], [0, 10], [-10, 0], [0, -10]]),       // both differences count, with different signs
  random(4),
  random(4),
  random(4, -5, 5),
  lit([[90, -90], [100, -100], [95, -92], [99, -99]]),
  lit([[-7, 7], [3, -3], [-2, 2], [0, 0]]),          // 20, 10, 4
];

// Subtask 2.
const s2 = [
  random(100),
  random(100),
  random(100, -3, 3),
  random(100, 0, 100),
  random(100, -100, 0),
  random(57),
  random(5),
  walk(100, 4),
  walk(100, 1),
  walk(30, 10),
  lit(Array.from({ length: 100 }, (_, i) => [i - 50, 50 - i])),           // 2 every time
  lit(Array.from({ length: 100 }, (_, i) => (i % 2 ? [100, 100] : [-100, -100]))),
  lit([...Array.from({ length: 99 }, (_, i) => [i - 50, 0]), [100, 100]]),   // only the last leg is long
  lit([[100, 100], ...Array.from({ length: 99 }, (_, i) => [i - 50, 0])]),   // only the first leg is long
  lit([...Array.from({ length: 50 }, (_, i) => [i * 2, 7]), ...Array.from({ length: 50 }, (_, i) => [98, 7 - i])]),   // the shortest leg is in the middle (0)
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
