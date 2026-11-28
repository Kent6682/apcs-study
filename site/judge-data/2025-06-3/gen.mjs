import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20250603);

function literal(n, t, maxv) {
  const a = [];
  for (let i = 0; i < n; i++) a.push(r.int(1, maxv));
  return { input: `${n} ${t}\n${a.join(' ')}\n` };
}

// Subtask 1: n <= 100, t <= 1000.
const s1 = [
  { input: '1 5\n9\n' }, // cannot move anything
  { input: '1 5\n5\n' }, // single level, exactly at the limit
  literal(100, 1000, 50),
  literal(100, 30, 40),
];

const s2 = [
  literal(2000, 1_000_000_000, 1_000_000_000),
  { params: [1, 300000, 1000000000, 1000000000, 0], label: 'n = 300000，沙包數隨機，最大 10^9' },
  { params: [2, 300000, 1000000000, 1, 2], label: 'n = 300000，每關都是 1 個沙包' },
  { params: [3, 300000, 5000000, 0, 1], label: 'n = 300000，沙包數由大到小' },
  { params: [4, 300000, 3000, 1000, 0], label: 'n = 300000，沙包數隨機，最大 1000' },
  { params: [5, 250000, 1000000000, 7, 0], label: 'n = 250000，沙包數隨機，最大 7' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 80, tests: s2 }] };
