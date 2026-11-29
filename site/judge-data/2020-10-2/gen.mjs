import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20201012);

/** limit 1: R = 1 and m = 1; limit 2: R = 1. Checks the promises of the statement. */
function lit(k, m, grid, limit = 3) {
  const R = grid.length, C = grid[0].length;
  if (R < 1 || R > 50 || C < 1 || C > 50 || m < 1 || m > 50 || k < 4 || k > 50) throw new Error('bad R, C, k or m');
  if (limit <= 2 && R !== 1) throw new Error('R must be 1 here');
  if (limit === 1 && m !== 1) throw new Error('m must be 1 here');
  let cities = 0;
  for (const row of grid) {
    if (row.length !== C || row.some((v) => !Number.isInteger(v) || v < -1 || v > 100)) throw new Error('bad cell');
    cities += row.filter((v) => v !== -1).length;
  }
  if (cities === 0) throw new Error('no city');
  return { input: `${R} ${C} ${k} ${m}\n${grid.map((row) => row.join(' ')).join('\n')}\n` };
}
/** empty: chance that a cell is not a city. */
function random(R, C, empty, lo = 0, hi = 100) {
  for (;;) {
    const g = Array.from({ length: R }, () => Array.from({ length: C }, () => (r.next() < empty ? -1 : r.int(lo, hi))));
    if (g.flat().some((v) => v !== -1)) return g;
  }
}

// Subtask 1: one row, one day.
const s1 = [
  lit(4, 1, [[7]], 1),                              // a city alone
  lit(4, 1, [[8, 8]], 1),                           // each sends 2 and gets 2
  lit(4, 1, [[8, 0]], 1),
  lit(4, 1, [[3, 3, 3]], 1),                        // 3 / 4 is 0: nobody moves
  lit(4, 1, [[100, -1, 100]], 1),                   // the gap keeps them apart
  lit(5, 1, [[10, 20, 30, 40]], 1),
  lit(50, 1, [[100, 49, 50]], 1),
  lit(4, 1, random(1, 50, 0, 0, 100), 1),
  lit(4, 1, random(1, 50, 0.3, 0, 100), 1),
  lit(7, 1, random(1, 50, 0.1, 0, 100), 1),
  lit(50, 1, random(1, 50, 0.2, 90, 100), 1),
  lit(4, 1, random(1, 9, 0.2, 0, 20), 1),
];

// Subtask 2: one row.
const s2 = [
  lit(4, 2, [[8, 0]], 2),                           // 6 and 2, then 5 and 3
  lit(4, 50, [[100, 0]], 2),
  lit(4, 50, [[100, 0, 0, 0, 0, 0, 0, 0]], 2),      // spreads along the row
  lit(4, 50, random(1, 50, 0, 0, 100), 2),
  lit(4, 50, random(1, 50, 0.2, 0, 100), 2),
  lit(5, 37, random(1, 50, 0.1, 0, 100), 2),
  lit(50, 50, random(1, 50, 0, 50, 100), 2),
  lit(4, 50, [[...Array(25).fill(100), ...Array(25).fill(0)]], 2),
  lit(6, 20, random(1, 30, 0.4, 0, 100), 2),
];

// Subtask 3.
const s3 = [
  lit(4, 1, [[8, 8], [8, 8]]),                      // each sends 4 and gets 4
  lit(4, 1, [[0, 20, 0], [20, 20, 20], [0, 20, 0]]),   // the middle one sends 5 four ways and gets 5 four times
  lit(4, 1, [[100, 100], [100, 100]]),
  lit(4, 3, [[40, -1], [-1, 40]]),                  // touching at a corner only: nothing moves
  lit(4, 2, [[16, 0, 0], [0, -1, 0], [0, 0, 0]]),
  lit(4, 50, random(50, 50, 0, 0, 100)),
  lit(4, 50, random(50, 50, 0.2, 0, 100)),
  lit(4, 50, random(50, 50, 0.5, 0, 100)),          // many gaps: small groups of cities
  lit(5, 50, random(50, 50, 0.1, 0, 100)),
  lit(50, 50, random(50, 50, 0, 50, 100)),
  lit(4, 1, random(50, 50, 0.3, 0, 100)),
  lit(4, 50, random(50, 50, 0.9, 0, 100)),          // nearly all empty
  lit(4, 50, Array.from({ length: 50 }, (_, i) => Array.from({ length: 50 }, (_, j) => (i === 25 && j === 25 ? 100 : 0)))),   // one full city in the middle
  lit(7, 23, random(13, 37, 0.25, 0, 100)),
  lit(4, 49, random(50, 2, 0.1, 0, 100)),
  lit(4, 50, Array.from({ length: 50 }, () => Array(50).fill(100))),
];

export default { subtasks: [{ points: 20, tests: s1 }, { points: 30, tests: s2 }, { points: 50, tests: s3 }] };
