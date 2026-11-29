/**
 * edges: [parent, child] pairs. sub: 1 (N <= 100, root at most 2 children, others at most 1), 2 (N <= 100), 3 (N <= 2000) or 4.
 * Checks the promises of the statement.
 */
function lit(edges, sub = 2) {
  const n = edges.length + 1;
  if (n < 2 || n > (sub <= 2 ? 100 : 2000)) throw new Error('bad N');
  const parent = Array(n).fill(-1), kids = Array(n).fill(0);
  for (const [a, b] of edges) {
    if (![a, b].every((v) => Number.isInteger(v) && v >= 0 && v < n) || a === b || parent[b] !== -1) throw new Error(`bad line ${a} ${b}`);
    parent[b] = a;
    kids[a]++;
  }
  const roots = parent.map((p, i) => (p === -1 ? i : -1)).filter((i) => i >= 0);
  if (roots.length !== 1) throw new Error('not exactly one ancestor');
  for (let v = 0; v < n; v++) { let steps = 0; for (let u = v; u !== roots[0]; u = parent[u]) if (++steps > n) throw new Error('a loop'); }
  if (sub === 1 && kids.some((k, v) => k > (v === roots[0] ? 2 : 1))) throw new Error('subtask 1: too many children');
  return { input: `${n}\n${edges.map((e) => e.join(' ')).join('\n')}\n` };
}
/** A path 0-1-2-...: the lines given from the far end. */
const path = (n) => Array.from({ length: n - 1 }, (_, i) => [n - 2 - i, n - 1 - i]);
/** Two arms hanging on a root with the largest number. */
function arms(left, right) {
  const root = left + right, edges = [];
  for (let i = 0; i < left; i++) edges.push([i === 0 ? root : i - 1, i]);
  for (let i = 0; i < right; i++) edges.push([i === 0 ? root : left + i - 1, left + i]);
  return edges;
}

// Subtask 1: a path, or two paths hanging on the ancestor.
const s1 = [
  lit([[1, 0]], 1),
  lit([[0, 1], [1, 2]], 1),
  lit(path(100), 1),                       // 99
  lit(arms(50, 49), 1),                    // 99: through the ancestor
  lit(arms(1, 98), 1),
  lit(arms(30, 30), 1),
  lit(arms(1, 1), 1),
  lit(arms(99, 0), 1),                    // one arm only
];

// Subtask 2: N <= 100.
const s2 = [
  lit([[0, 1], [0, 2], [0, 3], [7, 0], [1, 4], [1, 5], [3, 6]]),
  lit([[0, 1], [0, 2], [2, 3]]),
  lit([[3, 0], [3, 5], [0, 1], [0, 2], [5, 4]]),
  lit([[2, 0], [0, 3], [3, 1]]),
  lit([[0, 1], [0, 2], [0, 3], [0, 4]]),                       // a star: 2
  lit([[0, 1], [1, 2], [2, 3], [2, 4], [3, 5], [4, 6], [5, 7], [6, 8]]),   // the longest way does not pass the ancestor
  { params: [1, 100, 0, 3, 1], label: 'N = 100，隨機' },
  { params: [2, 100, 3, 3, 1], label: 'N = 100，一長串，每人再多一個小孩' },
  { params: [3, 100, 5, 0, 1], label: 'N = 100，一長串的尾端有很多小孩' },
  { params: [4, 100, 4, 2, 1], label: 'N = 100，每人兩個小孩' },
  { params: [5, 99, 0, 100, 1], label: 'N = 99，隨機，小孩數不限' },
  { params: [6, 100, 7, 0, 1], label: 'N = 100，祖先下面先一小段，再分成兩條長分支' },
  { params: [7, 57, 7, 0, 0], label: 'N = 57，祖先下面先一小段，再分成兩條長分支，照順序編號' },
];

// Subtask 3: N <= 2000.
const s3 = [
  lit(path(2000), 3),
  lit(arms(700, 1299), 3),
  { params: [11, 2000, 0, 3, 1], label: 'N = 2000，隨機' },
  { params: [12, 2000, 0, 2000, 1], label: 'N = 2000，隨機，小孩數不限' },
  { params: [13, 2000, 3, 3, 1], label: 'N = 2000，一長串，每人再多一個小孩' },
  { params: [14, 2000, 5, 0, 1], label: 'N = 2000，一長串的尾端有很多小孩' },
  { params: [15, 2000, 4, 2, 1], label: 'N = 2000，每人兩個小孩' },
  { params: [16, 2000, 2, 2000, 1], label: 'N = 2000，所有人都是祖先的小孩' },
  { params: [17, 1999, 0, 2, 1], label: 'N = 1999，隨機，最多兩個小孩' },
  { params: [18, 2000, 7, 0, 1], label: 'N = 2000，祖先下面先一小段，再分成兩條長分支' },
  { params: [19, 1777, 7, 0, 0], label: 'N = 1777，祖先下面先一小段，再分成兩條長分支，照順序編號' },
];

// Subtask 4.
const s4 = [
  { params: [21, 100000, 0, 3, 1], label: 'N = 100000，隨機' },
  { params: [22, 100000, 0, 100000, 1], label: 'N = 100000，隨機，小孩數不限' },
  { params: [23, 100000, 1, 3, 1], label: 'N = 100000，一代傳一代' },
  { params: [24, 100000, 3, 3, 1], label: 'N = 100000，一長串，每人再多一個小孩' },
  { params: [25, 100000, 5, 0, 1], label: 'N = 100000，一長串的尾端有 5 萬個小孩' },
  { params: [26, 100000, 4, 2, 1], label: 'N = 100000，每人兩個小孩' },
  { params: [27, 100000, 2, 100000, 1], label: 'N = 100000，所有人都是祖先的小孩' },
  { params: [28, 100000, 4, 10, 0], label: 'N = 100000，每人十個小孩，照順序編號' },
  { params: [29, 99999, 0, 2, 1], label: 'N = 99999，隨機，最多兩個小孩' },
  { params: [30, 100000, 6, 0, 1], label: 'N = 100000，兩條很長的分支' },
  { params: [31, 100000, 7, 0, 1], label: 'N = 100000，祖先下面先一小段，再分成兩條長分支' },
  { params: [32, 99999, 7, 0, 0], label: 'N = 99999，祖先下面先一小段，再分成兩條長分支，照順序編號' },
];

export default {
  genFile: 'gen.h',
  subtasks: [{ points: 10, tests: s1 }, { points: 30, tests: s2 }, { points: 30, tests: s3 }, { points: 30, tests: s4 }],
};
