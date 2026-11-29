import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20260343);

/** cost: full n x n table (0-based arrays), tasks: 1-based places, all different. */
function lit(tasks, cost) {
  const n = cost.length;
  for (let i = 0; i < n; i++) {
    if (cost[i][i] !== 0) throw new Error('diagonal must be 0');
    for (let j = 0; j < n; j++) if (cost[i][j] !== cost[j][i]) throw new Error('table must be symmetric');
  }
  if (new Set(tasks).size !== tasks.length) throw new Error('tasks repeat');
  return { input: `${n} ${tasks.length}\n${tasks.join(' ')}\n${cost.map((row) => row.join(' ')).join('\n')}\n` };
}

function table(n, value) {
  const cost = Array.from({ length: n }, () => Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) cost[i][j] = cost[j][i] = value(i, j);
  return cost;
}

function tasks(n, k) {
  const all = Array.from({ length: n }, (_, i) => i + 1);
  for (let i = n - 1; i > 0; i--) {
    const j = r.int(0, i);
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all.slice(0, k);
}

const random = (n, k, cmax) => lit(tasks(n, k), table(n, () => r.int(0, cmax)));
/** Two districts: cheap inside, expensive across. */
const districts = (n, k) => lit(tasks(n, k), table(n, (i, j) => (i % 2 === j % 2 ? r.int(0, 3) : r.int(40, 50))));

// Subtask 1: k <= 15.
const s1 = [
  lit([2], table(2, () => 7)),                              // both must end at place 2: 7 + 7
  lit([1], table(2, () => 9)),                              // the task is where they already stand
  lit([3], table(3, (i, j) => [[0, 1, 50], [1, 0, 2], [50, 2, 0]][i][j])),   // the only task is at the final place
  lit([2, 3, 4], table(5, () => 0)),                        // everything is free
  lit([2, 3], [[0, 1, 1, 50], [1, 0, 50, 1], [1, 50, 0, 1], [50, 1, 1, 0]].map((row) => [...row])),
  random(6, 4, 9),
  random(10, 10, 50),
  random(16, 15, 50),
  districts(16, 15),
  districts(12, 12),
  random(15, 15, 3),
  { params: [1, 2000, 15, 50, 0], label: 'n = 2000，k = 15，花費隨機' },
  { params: [2, 2000, 15, 50, 1], label: 'n = 2000，k = 15，分成兩區' },
];

// Subtask 2.
const s2 = [
  random(40, 40, 50),
  districts(60, 50),
  { params: [3, 2000, 2000, 50, 0], label: 'n = k = 2000，花費隨機' },
  { params: [4, 2000, 2000, 50, 1], label: 'n = k = 2000，分成兩區' },
  { params: [5, 2000, 1000, 50, 0], label: 'n = 2000，k = 1000' },
  { params: [6, 2000, 1999, 1, 0], label: 'n = 2000，花費只有 0 和 1' },
  { params: [7, 1500, 1500, 50, 1], label: 'n = k = 1500，分成兩區' },
  { params: [8, 2000, 500, 5, 0], label: 'n = 2000，k = 500，花費 0 到 5' },
  { params: [9, 300, 300, 50, 0], label: 'n = k = 300，花費隨機' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
