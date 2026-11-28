import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20250604);

function literal(n, k, maxd) {
  const d = Array.from({ length: n }, () => Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) d[i][j] = d[j][i] = r.int(1, maxd);
  return { input: `${n} ${k}\n${d.map((row) => row.join(' ')).join('\n')}\n` };
}

// Subtask 1: k = 2, n <= 10.
const s1 = [{ input: '2 2\n0 9\n9 0\n' }, literal(6, 2, 20), literal(10, 2, 100), literal(10, 2, 3)];

const s2 = [
  literal(8, 8, 50), // k = n: nothing can share a group
  literal(40, 7, 1000),
  { params: [1, 500, 2, 100000000, 0], label: 'n = 500，k = 2，距離隨機，最大 10^8' },
  { params: [2, 500, 250, 100000000, 0], label: 'n = 500，k = 250，距離隨機，最大 10^8' },
  { params: [3, 500, 499, 1000, 0], label: 'n = 500，k = 499，距離隨機，最大 1000' },
  { params: [4, 500, 20, 99999999, 1], label: 'n = 500，k = 20，物品排在一條線上' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 80, tests: s2 }] };
