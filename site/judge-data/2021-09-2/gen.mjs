import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20210912);

/** bosses: [r, c, s, t]. flat: the limits of subtask 1. Checks the promises of the statement. */
function lit(n, m, bosses, flat = false) {
  if (n < 1 || n > 100 || m < 1 || m > 100 || bosses.length < 1 || bosses.length > 500) throw new Error('bad n, m or k');
  for (const [row, col, s, t] of bosses) {
    if (row < 0 || row >= n || col < 0 || col >= m) throw new Error(`(${row}, ${col}) is off the board`);
    if (Math.abs(s) > 100 || Math.abs(t) > 100) throw new Error('step too long');
    if (flat && (n !== 1 || row !== 0 || s !== 0)) throw new Error('not a subtask 1 input');
  }
  if (new Set(bosses.map((b) => b.join(','))).size !== bosses.length) throw new Error('two bosses are exactly alike');
  return { input: `${n} ${m} ${bosses.length}\n${bosses.map((b) => b.join(' ')).join('\n')}\n` };
}

/** k different bosses; steps drawn from [-maxStep, maxStep] (rows only when flat is false). */
function random(n, m, k, maxStep, flat = false) {
  const seen = new Set();
  const bosses = [];
  for (let guard = 0; bosses.length < k && guard < k * 200; guard++) {
    const b = [r.int(0, n - 1), r.int(0, m - 1), flat ? 0 : r.int(-maxStep, maxStep), r.int(-maxStep, maxStep)];
    if (seen.has(b.join(','))) continue;
    seen.add(b.join(','));
    bosses.push(b);
  }
  return lit(n, m, bosses, flat);
}
const F = (m, bosses) => lit(1, m, bosses, true);

// Subtask 1: one row, every boss moves along it.
const s1 = [
  F(1, [[0, 0, 0, 0]]),                              // drops a bomb and blows up on it: nothing is left
  F(5, [[0, 2, 0, 0]]),
  F(5, [[0, 0, 0, 1]]),                              // walks off to the right: a bomb on every cell
  F(5, [[0, 4, 0, -1]]),
  F(5, [[0, 0, 0, 1], [0, 4, 0, -1]]),
  F(6, [[0, 0, 0, 1], [0, 5, 0, -1]]),
  F(7, [[0, 3, 0, 1], [0, 3, 0, -1]]),               // both start on the same cell
  F(9, [[0, 0, 0, 2], [0, 1, 0, 2], [0, 8, 0, -4]]),
  F(10, [[0, 0, 0, 3], [0, 3, 0, 3], [0, 6, 0, 3]]),
  F(10, [[0, 4, 0, 1], [0, 2, 0, 3]]),
  F(10, [[0, 5, 0, 0], [0, 3, 0, 2], [0, 7, 0, -2]]),
  random(1, 100, 500, 3, true),
  random(1, 100, 500, 10, true),
  random(1, 100, 200, 1, true),
  random(1, 100, 60, 2, true),
  random(1, 100, 500, 100, true),
  random(1, 30, 150, 2, true),
  random(1, 100, 20, 1, true),
];

// Subtask 2.
const s2 = [
  lit(3, 3, [[1, 1, 0, 0]]),
  lit(3, 3, [[0, 0, 1, 1], [2, 2, -1, -1]]),
  lit(5, 5, [[0, 0, 1, 0], [0, 4, 1, 0], [4, 2, -1, 0]]),
  lit(5, 5, [[0, 0, 1, 1], [0, 4, 1, -1]]),
  lit(4, 6, [[0, 0, 0, 1], [3, 0, 0, 1], [0, 5, 1, 0]]),
  lit(100, 100, [[0, 0, 1, 1], [99, 99, -1, -1], [0, 99, 1, -1], [99, 0, -1, 1]]),
  random(100, 100, 500, 1),
  random(100, 100, 500, 2),
  random(100, 100, 500, 5),
  random(100, 100, 500, 100),
  random(20, 20, 500, 1),
  random(20, 20, 400, 2),
  random(10, 100, 500, 2),
  random(100, 10, 500, 2),
  random(50, 50, 100, 1),
  random(7, 7, 196, 1),
  random(100, 100, 30, 1),
  random(3, 3, 80, 1),
];

export default { subtasks: [{ points: 50, tests: s1 }, { points: 50, tests: s2 }] };
