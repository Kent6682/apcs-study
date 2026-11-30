import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261225);
/** roads: [a, b, w] */
const lit = (n, roads) => ({ input: `${n} ${roads.length}\n${roads.map((e) => e.join(' ')).join('\n')}${roads.length ? '\n' : ''}` });
/** Random roads; with `joined`, a random spanning tree is laid first. */
function random(n, m, top, joined = true) {
  const roads = [];
  if (joined) for (let i = 2; i <= n && roads.length < m; i++) roads.push([i, r.int(1, i - 1), r.int(1, top)]);
  while (roads.length < m) {
    const a = r.int(1, n), b = r.int(1, n);
    if (a !== b) roads.push([a, b, r.int(1, top)]);
  }
  for (let i = roads.length - 1; i > 0; i--) { const j = r.int(0, i); [roads[i], roads[j]] = [roads[j], roads[i]]; }
  return lit(n, roads);
}

// Subtask 1: n, m <= 1000.
const s1 = [
  lit(1, []),
  lit(2, [[1, 2, 7]]),
  lit(2, []),                                                         // no road at all: -1
  lit(4, [[1, 2, 1], [2, 3, 4], [1, 3, 3], [3, 4, 2], [2, 4, 5]]),
  lit(3, [[1, 2, 5]]),
  lit(3, [[1, 2, 5], [1, 2, 3], [2, 3, 4], [2, 3, 9]]),               // two roads between the same cities
  lit(4, [[1, 2, 1000000000], [2, 3, 1000000000], [3, 4, 1000000000]]),
  random(1000, 1000, 1000000000),
  random(1000, 1000, 5),                                              // many equal costs
  random(300, 1000, 1000),
  random(1000, 999, 1000000000),                                      // exactly a tree
  random(1000, 1000, 100, false),                                     // probably not all joined
];

// Subtask 2: n, m <= 200000.
const s2 = [
  { params: [1, 200000, 200000, 0, 1000000000], label: 'n = m = 200000，隨機（一定連得起來）' },
  { params: [2, 100000, 200000, 1, 1000000000], label: '最貴的路剛好連成一棵樹，答案要避開它們' },
  { params: [3, 200000, 200000, 2, 1000000000], label: '最後一個城市沒有任何路：-1' },
  { params: [4, 200000, 200000, 3, 1000000000], label: '一條便宜的長鏈，加上很多貴的路' },
  { params: [5, 200000, 200000, 4, 1000000000], label: '每條路的造價都一樣' },
  { params: [6, 1000, 200000, 0, 1000000000], label: 'n = 1000，m = 200000，很多條路' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
