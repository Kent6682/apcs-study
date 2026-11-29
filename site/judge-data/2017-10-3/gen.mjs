/**
 * kids: for node i (1-based) the list of its children.
 * sub: 1 (n <= 4, star, at most 3 children), 2 (n <= 1000, at most 3 children), 3 (at most 3 children) or 4.
 * Checks the promises of the statement.
 */
function lit(kids, sub = 2) {
  const n = kids.length;
  if (n < 1 || n > 1000 || (sub === 1 && n > 4)) throw new Error('bad n');
  const parent = Array(n + 1).fill(0);
  kids.forEach((list, i) => {
    if (sub <= 3 && list.length > 3) throw new Error('more than 3 children');
    for (const c of list) {
      if (!Number.isInteger(c) || c < 1 || c > n || c === i + 1 || parent[c] !== 0) throw new Error(`bad child ${c}`);
      parent[c] = i + 1;
    }
  });
  const roots = [];
  for (let v = 1; v <= n; v++) if (parent[v] === 0) roots.push(v);
  if (roots.length !== 1) throw new Error('not exactly one root');
  let seen = 0;
  for (const todo = [roots[0]]; todo.length > 0;) { const v = todo.pop(); seen++; todo.push(...kids[v - 1]); }
  if (seen !== n) throw new Error('not connected');
  if (sub === 1 && kids.some((list, i) => i + 1 !== roots[0] && list.length > 0)) throw new Error('subtask 1: only the root has children');
  return { input: `${n}\n${kids.map((list) => [list.length, ...list].join(' ')).join('\n')}\n` };
}

// Subtask 1: n <= 4; everything but the root is a leaf.
const s1 = [
  lit([[]], 1),
  lit([[2], []], 1),
  lit([[], [1]], 1),                               // the root is node 2
  lit([[2, 3], [], []], 1),
  lit([[], [], [1, 2]], 1),
  lit([[], [4, 1, 3], [], []], 1),                 // the root is node 2 with three leaves
  lit([[], [], [], [3, 2, 1]], 1),
  lit([[2, 3, 4], [], [], []], 1),
];

// Subtask 2: n <= 1000, at most 3 children.
const s2 = [
  lit([[], [6, 7], [1, 4], [], [3, 2], [], []]),
  lit([[6], [5, 3, 8], [], [1, 7], [9], [], [2], [], []]),
  lit([[2, 3], [], [4], [5], []]),
  lit([[2], [3], [4], [5], []]),                   // a path: 4 + 3 + 2 + 1
  lit([[], [1], [2], [3], [4]]),                   // the same path numbered from the leaf
  { params: [1, 1000, 0, 3, 1], label: 'n = 1000，隨機' },
  { params: [2, 1000, 1, 3, 1], label: 'n = 1000，一長串' },
  { params: [3, 1000, 3, 3, 1], label: 'n = 1000，一長串，每個節點再掛一片葉子' },
  { params: [4, 1000, 4, 3, 1], label: 'n = 1000，每個節點 3 個子節點' },
  { params: [5, 1000, 4, 2, 0], label: 'n = 1000，每個節點 2 個子節點，照順序編號' },
  { params: [6, 999, 0, 2, 1], label: 'n = 999，隨機，最多 2 個子節點' },
];

// Subtask 3: at most 3 children.
const s3 = [
  { params: [11, 100000, 0, 3, 1], label: 'n = 100000，隨機' },
  { params: [12, 100000, 1, 3, 1], label: 'n = 100000，一長串（答案超過 int）' },
  { params: [13, 100000, 1, 3, 0], label: 'n = 100000，一長串，照順序編號' },
  { params: [14, 100000, 3, 3, 1], label: 'n = 100000，一長串，每個節點再掛一片葉子' },
  { params: [15, 100000, 4, 3, 1], label: 'n = 100000，每個節點 3 個子節點' },
  { params: [16, 100000, 4, 2, 1], label: 'n = 100000，每個節點 2 個子節點' },
  { params: [17, 100000, 0, 2, 1], label: 'n = 100000，隨機，最多 2 個子節點' },
  { params: [18, 99999, 0, 1, 1], label: 'n = 99999，每個節點最多 1 個子節點' },
  { params: [19, 100000, 6, 3, 1], label: 'n = 100000，九萬個節點的一長串，其他掛在旁邊（答案超過 int）' },
  { params: [20, 70000, 1, 3, 1], label: 'n = 70000，一長串（答案超過 int）' },
];

// Subtask 4.
const s4 = [
  lit([[], [1, 3, 4, 5, 6], [], [], [], []], 4),
  { params: [21, 100000, 2, 100000, 1], label: 'n = 100000，全部掛在根節點下面' },
  { params: [22, 100000, 5, 0, 1], label: 'n = 100000，一長串的尾端掛了 5 萬片葉子' },
  { params: [23, 100000, 0, 50, 1], label: 'n = 100000，隨機，最多 50 個子節點' },
  { params: [24, 100000, 4, 300, 1], label: 'n = 100000，每個節點 300 個子節點' },
  { params: [25, 100000, 0, 100000, 1], label: 'n = 100000，隨機，子節點數沒有限制' },
  { params: [26, 100000, 4, 7, 0], label: 'n = 100000，每個節點 7 個子節點，照順序編號' },
  { params: [27, 100000, 1, 5, 1], label: 'n = 100000，一長串' },
  { params: [28, 2, 2, 5, 1], label: 'n = 2' },
  { params: [29, 100000, 7, 5, 1], label: 'n = 100000，一長串，每個節點再掛 4 片葉子' },
  { params: [30, 100000, 7, 4, 1], label: 'n = 100000，一長串，每個節點再掛 3 片葉子' },
  { params: [31, 100000, 6, 100000, 1], label: 'n = 100000，九萬個節點的一長串，其他隨便掛（答案超過 int）' },
  { params: [32, 100000, 6, 10, 1], label: 'n = 100000，九萬個節點的一長串，其他掛在旁邊，最多 10 個子節點' },
];

export default {
  genFile: 'gen.h',
  subtasks: [{ points: 10, tests: s1 }, { points: 30, tests: s2 }, { points: 30, tests: s3 }, { points: 30, tests: s4 }],
};
