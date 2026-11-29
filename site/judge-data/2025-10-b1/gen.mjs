import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20251021);

/** dinos: [row, col]; hits: [a, b, S, d]. */
function lit(R, C, D, dinos, hits) {
  for (const [a, b, S, d] of hits) if (a < 0 || a >= R || b < 0 || b >= C || S % 2 === 0 || S < 1 || S > 19 || d < 1 || d > 10) throw new Error(`bad hit ${a} ${b} ${S} ${d}`);
  for (const [x, y] of dinos) if (x < 0 || x >= R || y < 0 || y >= C) throw new Error(`bad dinosaur ${x} ${y}`);
  return { input: `${R} ${C} ${D}\n${dinos.length}\n${dinos.map((x) => x.join(' ')).join(dinos.length ? '\n' : '')}${dinos.length ? '\n' : ''}${hits.length}\n${hits.map((x) => x.join(' ')).join('\n')}\n` };
}

const odd = (max) => 2 * r.int(0, (max - 1) / 2) + 1;

function random(R, C, D, K, M, maxS) {
  const dinos = Array.from({ length: K }, () => [r.int(0, R - 1), r.int(0, C - 1)]);
  const hits = Array.from({ length: M }, () => [r.int(0, R - 1), r.int(0, C - 1), odd(maxS), r.int(1, 10)]);
  return lit(R, C, D, dinos, hits);
}

/** Every hit lands on the same few centres, so later hits find the dinosaurs already stunned. */
function repeated(R, C, D, K, M, maxS) {
  const centres = Array.from({ length: 3 }, () => [r.int(0, R - 1), r.int(0, C - 1)]);
  const dinos = Array.from({ length: K }, () => {
    const [a, b] = centres[r.int(0, 2)];
    return [Math.min(R - 1, Math.max(0, a + r.int(-2, 2))), Math.min(C - 1, Math.max(0, b + r.int(-2, 2)))];
  });
  const hits = Array.from({ length: M }, () => [...centres[r.int(0, 2)], odd(maxS), r.int(1, 10)]);
  return lit(R, C, D, dinos, hits);
}

// Subtask 1: one row.
const s1 = [
  lit(1, 1, 7, [], [[0, 0, 1, 3]]),                                  // no dinosaurs: 4 4 0
  lit(1, 1, 7, [[0, 0]], [[0, 0, 1, 3]]),                            // the dinosaur takes the hit: 7 7 0
  lit(1, 1, 7, [[0, 0]], [[0, 0, 1, 3], [0, 0, 1, 3]]),              // second hit finds it stunned: 4 4 0
  lit(1, 5, 2, [[0, 4]], [[0, 0, 19, 10]]),                          // the square reaches far past the map
  lit(1, 9, 10, [[0, 0], [0, 8]], [[0, 4, 7, 5], [0, 4, 9, 5], [0, 4, 9, 5]]),   // 7 wide misses both, 9 wide hits both
  lit(1, 6, 1, [], [[0, 2, 1, 10], [0, 2, 1, 10], [0, 3, 3, 10]]),   // heights go negative
  random(1, 100, 100, 100, 100, 19),
  random(1, 100, 50, 10, 100, 19),
  random(1, 100, 50, 0, 100, 5),
  repeated(1, 100, 100, 100, 100, 7),
  random(1, 30, 9, 30, 100, 3),
  random(1, 100, 100, 100, 100, 1),                                  // every hit is a single cell
];

// Subtask 2.
const s2 = [
  lit(3, 3, 5, [[1, 1]], [[1, 1, 3, 2], [1, 1, 3, 2]]),              // whole map; the first hit only stuns
  lit(3, 3, 5, [[0, 0], [0, 0], [2, 2]], [[0, 0, 1, 1], [2, 2, 1, 1], [1, 1, 1, 9]]),   // two dinosaurs on one cell
  lit(4, 4, 10, [[3, 3]], [[0, 0, 5, 1], [3, 0, 3, 2], [0, 3, 3, 4]]),   // squares cut off at corners
  lit(2, 2, 100, [], [[0, 0, 19, 10]]),
  random(100, 100, 100, 100, 100, 19),
  random(100, 100, 100, 100, 100, 19),
  random(100, 100, 100, 5, 100, 19),
  random(100, 100, 1, 0, 100, 19),
  repeated(100, 100, 100, 100, 100, 9),
  repeated(40, 60, 30, 100, 100, 5),
  random(100, 2, 77, 50, 100, 19),
  random(2, 100, 77, 50, 100, 19),
  random(50, 50, 100, 100, 100, 1),
  random(17, 23, 100, 100, 1, 19),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
