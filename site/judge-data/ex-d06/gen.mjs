import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261222);
/** edges: [a, b, w] */
const lit = (n, edges) => ({ input: `${n}\n${edges.map((e) => e.join(' ')).join('\n')}${edges.length ? '\n' : ''}` });
function randomTree(n, top) {
  const label = Array.from({ length: n }, (_, i) => i + 1);
  for (let i = n - 1; i > 0; i--) { const j = r.int(0, i); [label[i], label[j]] = [label[j], label[i]]; }
  const edges = [];
  for (let i = 1; i < n; i++) edges.push([label[i], label[r.int(0, i - 1)], r.int(1, top)]);
  return lit(n, edges);
}

// Subtask 1: n <= 1000.
const s1 = [
  lit(1, []),
  lit(2, [[1, 2, 1000000000]]),
  lit(5, [[1, 2, 3], [1, 3, 4], [3, 4, 5], [3, 5, 1]]),
  lit(4, [[1, 2, 1], [2, 3, 1], [3, 4, 1]]),                      // a path
  lit(5, [[1, 2, 10], [1, 3, 10], [1, 4, 10], [1, 5, 1]]),         // a star: two long arms
  lit(6, [[4, 1, 5], [1, 2, 1], [2, 3, 1], [3, 5, 1], [5, 6, 9]]), // the far ends are not node 1
  randomTree(1000, 1000000000),
  randomTree(1000, 1),
  randomTree(999, 10),
];

// Subtask 2: n <= 200000.
const s2 = [
  { params: [1, 200000, 0, 1000000000], label: 'n = 200000，隨機的樹' },
  { params: [2, 200000, 1, 1000000000], label: 'n = 200000，一條長鏈（很深）' },
  { params: [3, 200000, 2, 1000000000], label: 'n = 200000，星形' },
  { params: [4, 200000, 3, 1000000000], label: 'n = 200000，毛毛蟲形' },
  { params: [5, 200000, 4, 1000000000], label: 'n = 200000，掃帚形' },
  { params: [6, 199999, 0, 1], label: 'n = 199999，隨機的樹，每條路長度 1' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
