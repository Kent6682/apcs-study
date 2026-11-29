import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20240614);

/** The statement promises every prefix has at most 2000 more of one kind than the other. */
function lit(k, a) {
  let bal = 0;
  for (const v of a) {
    bal += v % 2 ? 1 : -1;
    if (Math.abs(bal) > 2000) throw new Error('prefix balance too large');
  }
  return { input: `${a.length} ${k}\n${a.join(' ')}\n` };
}
const random = (n, k, max) => lit(k, Array.from({ length: n }, () => r.int(1, max)));

// Subtask 1: n <= 1000.
const s1 = [
  lit(10, [7]),                              // one number: nothing can be taken
  lit(10, [3, 4]),
  lit(6, [3, 4]),                            // 7 is too much
  lit(100, [2, 4, 6, 8]),                    // all even
  lit(20, [3, 4, 9, 2, 6]),
  lit(5, [1, 2, 3, 4]),
  lit(1000, [1, 1, 2, 2, 1, 1]),             // all six do not balance; the best takes four of them
  lit(9, [2, 1, 100, 100, 1, 2]),            // front pair or back pair, 3 each; both pairs together is 6
  lit(1000000000, Array.from({ length: 1000 }, (_, i) => (i % 2 ? 4999 : 5000))),   // take everything
  random(1000, 1000000000, 5000),
  random(1000, 30000, 5000),
  random(1000, 500, 9),
  random(999, 7, 5),
  random(1000, 1, 3),
];

// Subtask 2.
const s2 = [
  random(3000, 2000000, 5000),
  { params: [1, 300000, 1000000000, 5000, 0], label: 'n = 300000，k = 10^9，奇偶隨機' },
  { params: [2, 300000, 400000000, 5000, 0], label: 'n = 300000，k 大約是總和的一半' },
  { params: [3, 300000, 1000000, 5000, 0], label: 'n = 300000，k = 10^6' },
  { params: [4, 300000, 1000000000, 5000, 1], label: 'n = 300000，一奇一偶交錯' },
  { params: [5, 300000, 300000000, 5000, 2], label: 'n = 300000，同一種連續出現很多個' },
  { params: [6, 300000, 1000000000, 5000, 2], label: 'n = 300000，同一種連續很多個，k = 10^9' },
  { params: [7, 300000, 1000000000, 5000, 3], label: 'n = 300000，1990 個偶數、1990 個奇數輪流出現' },
  { params: [11, 300000, 3000000, 5000, 3], label: 'n = 300000，偶數和奇數各一大段輪流，k = 3 × 10^6' },
  { params: [8, 300000, 200000, 2, 4], label: 'n = 300000，只有 1 和 2' },
  { params: [9, 299999, 123456789, 5000, 0], label: 'n = 299999' },
  { params: [10, 300000, 5000, 5000, 2], label: 'n = 300000，k = 5000' },
  { params: [12, 300000, 500000000, 5000, 1], label: 'n = 300000，一奇一偶交錯，k = 5 × 10^8' },
  { params: [13, 300000, 100000000, 5000, 5], label: 'n = 300000，兩奇兩偶輪流，k = 10^8' },
  { params: [14, 299999, 1000000000, 3, 5], label: 'n = 299999，兩奇兩偶輪流，數字很小' },
  { params: [15, 300000, 700000000, 5000, 5], label: 'n = 300000，兩奇兩偶輪流，k = 7 × 10^8' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 80, tests: s2 }] };
