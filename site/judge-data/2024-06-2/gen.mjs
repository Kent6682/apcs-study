import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20240612);
const lit = (H, W, strokes) => ({ input: `${H} ${W} ${strokes.length}\n${strokes.map((s) => s.join(' ')).join('\n')}\n` });
const random = (H, W, N, maxT) => lit(H, W, Array.from({ length: N }, () => [r.int(0, H - 1), r.int(0, W - 1), r.int(0, maxT), r.int(1, 10)]));

// Subtask 1: one row.
const s1 = [
  lit(1, 1, [[0, 0, 0, 5]]),
  lit(1, 1, [[0, 0, 20, 10], [0, 0, 20, 10]]),        // reaches far outside a single cell
  lit(1, 8, [[0, 2, 1, 3], [0, 4, 2, 5]]),
  lit(1, 20, [[0, 0, 20, 1]]),                        // covers the whole row from one end
  lit(1, 20, [[0, 19, 3, 2], [0, 0, 3, 2]]),          // cut off at both ends
  lit(1, 10, [[0, 5, 0, 7], [0, 5, 0, 7], [0, 5, 0, 7]]),   // t = 0 three times on one cell
  random(1, 20, 100, 20),
  random(1, 20, 100, 3),
  random(1, 20, 10, 6),
  random(1, 7, 50, 2),
];

// Subtask 2.
const s2 = [
  lit(3, 4, [[1, 1, 1, 2], [0, 3, 0, 7]]),
  lit(5, 5, [[2, 2, 2, 1]]),                          // a diamond in the middle
  lit(5, 5, [[0, 0, 3, 1], [4, 4, 3, 1]]),            // two corners overlapping in the middle
  lit(20, 20, [[10, 10, 20, 10]]),                    // one stroke covers nearly everything
  lit(20, 1, [[5, 0, 4, 3], [15, 0, 4, 3]]),          // a single column
  random(20, 20, 100, 20),
  random(20, 20, 100, 5),
  random(20, 20, 100, 0),
  random(6, 7, 12, 3),
  random(20, 20, 3, 8),
  random(13, 19, 100, 9),
  random(2, 20, 60, 4),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
