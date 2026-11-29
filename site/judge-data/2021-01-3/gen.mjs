import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20210113);

/** cuts: [x, turn]. maxN: the limit of the subtask. Checks the promises of the statement. */
function lit(L, cuts, maxN = 200000) {
  const n = cuts.length;
  if (n < 1 || n > maxN || L < 1 || L > 10000000) throw new Error('bad n or L');
  if (new Set(cuts.map((c) => c[0])).size !== n) throw new Error('two cuts at the same place');
  if ([...cuts.map((c) => c[1])].sort((a, b) => a - b).some((v, i) => v !== i + 1)) throw new Error('the turns are not 1..n');
  if (cuts.some(([x]) => !Number.isInteger(x) || x <= 0 || x >= L)) throw new Error('a cut is not inside the stick');
  return { input: `${n} ${L}\n${cuts.map((c) => c.join(' ')).join('\n')}\n` };
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
/** n different places inside (0, L), sorted. */
function places(n, L) {
  const set = new Set();
  while (set.size < n) set.add(r.int(1, L - 1));
  return [...set].sort((a, b) => a - b);
}
/** order: 'random', 'up' (left to right) or 'down'. The lines come in random order. */
function cuts(n, L, order) {
  const xs = places(n, L);
  let turns = xs.map((_, i) => i + 1);
  if (order === 'down') turns.reverse();
  if (order === 'random') shuffle(turns);
  return shuffle(xs.map((x, i) => [x, turns[i]]));
}
const S = (L, c) => lit(L, c, 1000);

// Subtask 1: n <= 1000.
const s1 = [
  S(2, [[1, 1]]),                                   // the shortest stick that can be cut
  S(10, [[5, 1]]),
  S(10, [[5, 1], [2, 2], [8, 3]]),
  S(10, [[8, 3], [2, 2], [5, 1]]),                  // the same cuts, lines in another order
  S(10, [[2, 1], [5, 2], [8, 3]]),                  // left to right: 10 + 8 + 5
  S(10, [[2, 3], [5, 2], [8, 1]]),                  // right to left: 10 + 8 + 5 as well
  S(10000000, [[1, 1], [9999999, 2]]),
  S(1001, Array.from({ length: 1000 }, (_, i) => [i + 1, i + 1])),          // every whole place, left to right
  S(10000000, cuts(1000, 10000000, 'random')),
  S(10000000, cuts(1000, 10000000, 'up')),          // about 5 * 10^9: more than an int holds
  S(10000000, cuts(1000, 10000000, 'down')),
  S(5000, cuts(1000, 5000, 'random')),
  S(100, cuts(99, 100, 'random')),
  S(1000000, cuts(777, 1000000, 'random')),
];

// Subtask 2: n <= 50000.
const s2 = [
  lit(10000000, cuts(3000, 10000000, 'random'), 50000),
  { params: [1, 50000, 10000000, 0], label: 'n = 50000，隨機的順序' },
  { params: [2, 50000, 10000000, 1], label: 'n = 50000，由左切到右' },
  { params: [3, 50000, 10000000, 2], label: 'n = 50000，由右切到左' },
  { params: [4, 50000, 10000000, 3], label: 'n = 50000，每次都切在正中間' },
  { params: [5, 50000, 50001, 0], label: 'n = 50000，每個整數位置都切' },
  { params: [6, 50000, 10000000, 5], label: 'n = 50000，從兩端輪流往中間切' },
  { params: [7, 49999, 9999991, 4], label: 'n = 49999，切的位置擠在中間' },
];

// Subtask 3.
const s3 = [
  { params: [11, 200000, 10000000, 0], label: 'n = 200000，隨機的順序' },
  { params: [12, 200000, 10000000, 1], label: 'n = 200000，由左切到右' },
  { params: [13, 200000, 10000000, 2], label: 'n = 200000，由右切到左' },
  { params: [14, 200000, 10000000, 3], label: 'n = 200000，每次都切在正中間' },
  { params: [15, 200000, 200001, 0], label: 'n = 200000，每個整數位置都切' },
  { params: [16, 200000, 10000000, 5], label: 'n = 200000，從兩端輪流往中間切' },
  { params: [17, 200000, 10000000, 4], label: 'n = 200000，切的位置擠在中間' },
  { params: [18, 199999, 3000000, 0], label: 'n = 199999，L = 3000000' },
  { params: [19, 200000, 200001, 1], label: 'n = 200000，每個整數位置都切，由左到右' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 30, tests: s2 }, { points: 50, tests: s3 }] };
