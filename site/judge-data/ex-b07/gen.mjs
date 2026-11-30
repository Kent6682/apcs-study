import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261210);
/** rows: [id, chinese, english, math] */
const lit = (k, rows) => ({ input: `${rows.length} ${k}\n${rows.map((x) => x.join(' ')).join('\n')}\n` });
function random(n, k, lo, hi) {
  const ids = new Set();
  while (ids.size < n) ids.add(r.int(1, 1000000000));
  return lit(k, [...ids].map((id) => [id, r.int(lo, hi), r.int(lo, hi), r.int(lo, hi)]));
}

// Subtask 1: n <= 1000.
const s1 = [
  lit(1, [[5, 0, 0, 0]]),
  lit(2, [[2, 50, 50, 50], [1, 50, 50, 50]]),                          // the same scores: smaller id first
  lit(3, [[9, 100, 0, 50], [8, 0, 100, 50], [7, 50, 50, 50]]),         // the same total and math: by id
  lit(3, [[1, 100, 100, 0], [2, 0, 100, 100], [3, 100, 0, 100]]),      // the same total: by math, then id
  lit(4, [[40, 1, 2, 3], [30, 3, 2, 1], [20, 2, 2, 2], [10, 0, 0, 7]]),
  lit(2, [[1000000000, 100, 100, 100], [1, 99, 100, 100]]),
  random(1000, 1000, 0, 100),
  random(1000, 1000, 95, 100),                                         // many ties
  random(1000, 17, 0, 3),
  random(999, 500, 60, 70),
];

// Subtask 2: n <= 100000.
const s2 = [
  { params: [1, 100000, 1000, 0], label: 'n = 100000，分數隨機' },
  { params: [2, 100000, 1000, 1], label: 'n = 100000，分數都在 90 到 100 之間，很多同分' },
  { params: [3, 100000, 1000, 2], label: 'n = 100000，每個人的分數都一樣，只能比編號' },
  { params: [4, 100000, 1000, 3], label: 'n = 100000，總分全部一樣，先比數學再比編號' },
  { params: [5, 99999, 1, 0], label: 'n = 99999，只要第一名' },
  { params: [6, 100000, 777, 1], label: 'n = 100000，很多同分，輸出前 777 名' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 40, tests: s1 }, { points: 60, tests: s2 }] };
