import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261217);
const lit = (a) => ({ input: `${a.length}\n${a.join(' ')}\n` });
const random = (n, lo, hi) => lit(Array.from({ length: n }, () => r.int(lo, hi)));

// Subtask 1: n <= 300.
const s1 = [
  lit([7]),
  lit([-7]),
  lit([-2, 1, -3, 4, -1, 2, 1, -5]),
  lit([-5, -2, -9]),                               // all negative: the largest single one
  lit([5, -100, 5]),
  lit([3, -1, 3, -1, 3]),                          // the whole row
  random(300, -1000000000, 1000000000),
  random(300, -10, 5),
  random(299, -1000000000, -1),
];

// Subtask 2: n <= 5000.
const s2 = [
  { params: [11, 5000, 0, 1000000000], label: 'n = 5000，隨機' },
  { params: [12, 5000, 2, 1000000000], label: 'n = 5000，全部是正數（答案超過 int）' },
  { params: [13, 5000, 0, 1000], label: 'n = 5000，小範圍隨機' },
  { params: [14, 4999, 1, 1000000000], label: 'n = 4999，全部是負數' },
];

// Subtask 3: n <= 200000.
const s3 = [
  { params: [1, 200000, 0, 1000000000], label: 'n = 200000，隨機' },
  { params: [2, 200000, 1, 1000000000], label: 'n = 200000，全部是負數' },
  { params: [3, 200000, 2, 1000000000], label: 'n = 200000，全部是正數（答案約 10^14）' },
  { params: [4, 200000, 3, 1000000000], label: 'n = 200000，大正大負交替' },
  { params: [5, 200000, 4, 1000000000], label: 'n = 200000，小負數裡偶爾有大正數' },
  { params: [6, 199999, 0, 1000], label: 'n = 199999，小範圍隨機' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 30, tests: s2 }, { points: 50, tests: s3 }] };
