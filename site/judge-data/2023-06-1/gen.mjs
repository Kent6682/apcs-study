import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20230611);

/** Checks the promises of the statement. */
function lit(points) {
  const n = points.length;
  if (n < 1 || n > 100) throw new Error(`bad n ${n}`);
  if (points[0][1] !== 0 || points[0][0] <= 0) throw new Error('the first point must be due east');
  let px = 0, py = 0;
  for (const [x, y] of points) {
    const dx = Math.abs(x - px), dy = Math.abs(y - py);
    if ((dx === 0) === (dy === 0)) throw new Error(`step to ${x} ${y} is not straight`);
    if (dx + dy > 100) throw new Error(`step to ${x} ${y} is too long`);
    if (Math.abs(x) > 10000 || Math.abs(y) > 10000) throw new Error('out of range');
    px = x;
    py = y;
  }
  return { input: `${n}\n${points.map((p) => p.join(' ')).join('\n')}\n` };
}

// east, north, west, south
const DX = [1, 0, -1, 0], DY = [0, 1, 0, -1];

/** turns: for every step after the first, 0 straight, 1 left, 2 U-turn, 3 right. */
function walk(turns, maxStep = 100) {
  const points = [];
  let x = 0, y = 0, dir = 0;
  for (const t of [0, ...turns]) {
    dir = (dir + t) % 4;
    const len = r.int(1, maxStep);
    x += DX[dir] * len;
    y += DY[dir] * len;
    points.push([x, y]);
  }
  return lit(points);
}
/** weights: how likely straight, left, U-turn, right are. */
function random(n, weights, maxStep = 100) {
  const bag = weights.flatMap((w, t) => Array(w).fill(t));
  return walk(Array.from({ length: n - 1 }, () => bag[r.int(0, bag.length - 1)]), maxStep);
}

// Subtask 1: two points.
const s1 = [
  lit([[2, 0], [2, 5]]),          // left
  lit([[2, 0], [2, -5]]),         // right
  lit([[7, 0], [3, 0]]),          // U-turn
  lit([[7, 0], [9, 0]]),          // straight on
  lit([[5, 0], [-3, 0]]),         // U-turn that passes the origin
  lit([[1, 0], [1, -100]]),
  lit([[100, 0], [100, 100]]),
  lit([[100, 0], [0, 0]]),        // back to the origin
  walk([1]),
  walk([3]),
  walk([2]),
  walk([0]),
  walk([3], 3),
  walk([1], 3),
];

// Subtask 2.
const s2 = [
  lit([[4, 0]]),                                  // a single step: no turns at all
  walk(Array(99).fill(1)),                        // left every time
  walk(Array(99).fill(3)),                        // right every time
  walk(Array(99).fill(2)),                        // back and forth
  walk(Array(99).fill(0), 100),                   // straight east
  walk(Array.from({ length: 99 }, (_, i) => (i % 2 ? 3 : 1))),   // a staircase: left, right, left, right
  walk([1, 1, 1, 1, 3, 3, 3, 3, 2, 2, 0, 0]),
  walk([1, 2, 3, 2, 1, 2, 3, 2]),                 // U-turns while facing every direction
  walk([3, 3, 2, 1, 1, 2, 0, 3]),
  random(100, [1, 1, 1, 1]),
  random(100, [1, 1, 1, 1]),
  random(100, [0, 3, 1, 3]),
  random(100, [0, 1, 5, 1], 5),
  random(100, [5, 1, 0, 1]),
  random(99, [1, 4, 1, 1], 2),
  random(37, [1, 1, 4, 4]),
  random(3, [0, 1, 1, 1]),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
