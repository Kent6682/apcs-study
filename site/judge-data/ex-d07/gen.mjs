import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261223);
/** roads: [a, b, w] */
const lit = (n, roads) => ({ input: `${n} ${roads.length}\n${roads.map((e) => e.join(' ')).join('\n')}\n` });
/** Random one-way roads. With `through`, a random route 1 -> ... -> n is laid first so that n can be reached. */
function random(n, m, top, through = true) {
  const roads = [];
  if (through) {
    let at = 1;
    while (at !== n && roads.length < m - 1) {
      const next = r.int(1, 4) === 1 ? n : r.int(2, n);
      if (next !== at) roads.push([at, next, r.int(1, top)]);
      at = next;
    }
    if (at !== n) roads.push([at, n, r.int(1, top)]);
  }
  while (roads.length < m) {
    const a = r.int(1, n), b = r.int(1, n);
    if (a !== b) roads.push([a, b, r.int(1, top)]);
  }
  return lit(n, roads);
}

// Subtask 1: n, m <= 1000.
const s1 = [
  lit(2, [[1, 2, 7]]),
  lit(2, [[2, 1, 3]]),                                              // the wrong way only
  lit(4, [[1, 2, 5], [1, 3, 2], [3, 2, 1], [2, 4, 1], [3, 4, 7]]),
  lit(3, [[1, 2, 5]]),
  lit(3, [[1, 2, 1000000000], [2, 3, 1000000000], [1, 3, 1000000000]]),
  lit(4, [[1, 2, 1], [2, 1, 1], [2, 3, 1], [3, 2, 1], [3, 4, 5], [1, 4, 9]]),   // cycles
  lit(5, [[1, 2, 1], [2, 3, 1], [3, 4, 1], [4, 5, 1], [1, 5, 5]]),            // a tie: 4 against 5
  random(1000, 1000, 1000000000),
  random(1000, 1000, 10),
  random(300, 1000, 1000),
  random(1000, 999, 1),
  random(1000, 1000, 1000, false),                                 // nothing laid on purpose: probably no way
];

// Subtask 2: n, m <= 200000.
const s2 = [
  { params: [1, 200000, 200000, 0, 1000000000], label: 'n = m = 200000，隨機（保證到得了）' },
  { params: [2, 200000, 200000, 1, 1000000000], label: '最短的是一條很長、每段都很短的路' },
  { params: [3, 200000, 200000, 2, 1000000000], label: '沒有路通到終點' },
  { params: [4, 100000, 199997, 3, 0], label: '梯子形的路網：i 到 i + 1 和 i 到 i + 2' },
  { params: [5, 200000, 200000, 4, 1000000000], label: '從起點直接通到每一個路口，再加上隨機的路' },
  { params: [6, 100000, 200000, 0, 1000000000], label: 'n = 100000，m = 200000' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
