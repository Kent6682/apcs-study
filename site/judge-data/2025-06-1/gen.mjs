import { rng } from '../../scripts/lib/rng.mjs';

const fmt = (k, x1, y1, x2, y2) => `${k}\n${x1} ${y1}\n${x2} ${y2}\n`;
const r = rng(20250601);

// Subtask 1: x1 = 3, x2 = 4, y1 = y2 = k.
const s1 = [1, 6, 13, 20].map((k) => ({ input: fmt(k, 3, k, 4, k) }));

// Most of these land on a position that is a multiple of both x1 and x2 while
// the player survives, so writing `else if` instead of two ifs gives a wrong
// answer. That is the classic mistake on this problem.
const s2 = [
  { input: fmt(20, 1, 1, 1, 1) },   // every landing is a multiple of both
  { input: fmt(20, 2, 1, 4, 1) },   // multiples of 4 are also multiples of 2
  { input: fmt(15, 3, 2, 3, 2) },   // x1 == x2, small damage
  { input: fmt(18, 2, 5, 6, 5) },
  { input: fmt(20, 5, 3, 10, 4) },
  { input: fmt(20, 7, 1, 10, 1) },  // long game, small damage
  { input: fmt(12, 6, 20, 6, 20) }, // dies on the first hit
  { input: fmt(r.int(1, 20), r.int(1, 10), r.int(1, 20), r.int(1, 10), r.int(1, 20)) },
];

export default { subtasks: [{ points: 40, tests: s1 }, { points: 60, tests: s2 }] };
