import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261001);
const fmt = (items, a, m, b, p) => `${items.length}\n${items.map(([x, y]) => `${x} ${y}`).join('\n')}\n${a} ${m} ${b} ${p}\n`;
const many = (n, maxX, maxY) => Array.from({ length: n }, () => [r.int(0, maxX), r.int(0, maxY)]);

// Subtask 1: n = 2.
const s1 = [
  { input: fmt([[3, 100], [4, 200]], 6, 55, 250, 38) },  // both need rounding up
  { input: fmt([[5, 300], [5, 700]], 5, 60, 500, 45) },  // both divide exactly: buying one extra is wrong
  { input: fmt([[0, 0], [0, 0]], 12, 80, 1000, 50) },    // nothing needed at all
  { input: fmt([[0, 999], [0, 1]], 30, 999, 1000, 1) },  // no eggs, exactly one bag
  { input: fmt([[10, 1000], [10, 1000]], 1, 1000, 1, 1000) }, // one egg per box, one gram per bag
  { input: fmt([[1, 1], [0, 0]], 50, 7, 1000, 9) },      // far less than one pack of each
  { input: fmt([[7, 1], [6, 1000]], 13, 21, 1000, 34) }, // eggs exact, flour one gram over
];

// Subtask 2: buying per dessert instead of in total gives a different answer on most of these.
const s2 = [
  { input: fmt(many(5, 10, 1000), 6, 90, 400, 30) },
  { input: fmt(many(50, 10, 1000), 12, 85, 1000, 47) },
  { input: fmt(many(1000, 10, 1000), 50, 1000, 1000, 1000) },
  { input: fmt(many(1000, 10, 1000), 7, 13, 333, 29) },
  { input: fmt(Array.from({ length: 1000 }, () => [10, 1000]), 1, 1000, 1, 1000) }, // largest possible answer
  { input: fmt(Array.from({ length: 1000 }, () => [0, 0]), 10, 100, 100, 100) },
  { input: fmt(Array.from({ length: 600 }, () => [1, 5]), 50, 120, 1000, 60) },     // 600 eggs = 12 boxes exactly, 3000 g = 3 bags exactly
  { input: fmt([[9, 1000]], 10, 500, 999, 2) },          // a single dessert
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
