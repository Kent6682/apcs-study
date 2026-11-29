import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20201014);

/** maxN: the limit of the subtask. Checks the promises of the statement. */
function lit(a, maxN = 100000) {
  const n = a.length / 2;
  if (!Number.isInteger(n) || n < 1 || n > maxN) throw new Error(`bad n ${n}`);
  const seen = Array(n + 1).fill(0);
  for (const v of a) {
    if (!Number.isInteger(v) || v < 1 || v > n) throw new Error(`bad number ${v}`);
    seen[v]++;
  }
  if (seen.slice(1).some((c) => c !== 2)) throw new Error('a number does not appear exactly twice');
  return { input: `${n}\n${a.join(' ')}\n` };
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const up = (n) => Array.from({ length: n }, (_, i) => i + 1);
const down = (n) => up(n).reverse();
const random = (n) => shuffle([...up(n), ...up(n)]);
const S = (a) => lit(a, 1000);
const M = (a) => lit(a, 40000);

// Subtask 1: n <= 1000.
const s1 = [
  S([1, 1]),
  S([1, 2, 1, 2]),                 // 1 lies between the 2s
  S([2, 1, 2, 1]),
  S([1, 2, 2, 1]),                 // only a 2 between the 1s: nothing counts
  S([2, 1, 1, 2]),                 // both 1s between the 2s: 2
  S([3, 3, 1, 2, 1, 2]),
  S([3, 1, 2, 3, 2, 1]),
  S([...up(1000), ...up(1000)]),
  S([...down(1000), ...up(1000)]),               // the largest sum: 999000
  S([...up(1000), ...down(1000)]),               // 0
  S(random(1000)),
  S(random(1000)),
  S(random(999)),
  S(random(10)),
];

// Subtask 2: n <= 40000.
const s2 = [
  M(random(3000)),
  { params: [1, 40000, 0], label: 'n = 40000，隨機' },
  { params: [2, 40000, 1], label: 'n = 40000，1 到 n 寫兩遍' },
  { params: [3, 40000, 2], label: 'n = 40000，由大到小再由小到大（總和最大）' },
  { params: [4, 40000, 3], label: 'n = 40000，由小到大再由大到小（總和是 0）' },
  { params: [5, 40000, 4], label: 'n = 40000，每個數字的兩次出現都相鄰' },
  { params: [6, 40000, 5], label: 'n = 40000，由大到小寫兩遍' },
  { params: [7, 39999, 6], label: 'n = 39999，大致由大到小再由小到大' },
  { params: [8, 40000, 0], label: 'n = 40000，隨機' },
];

// Subtask 3.
const s3 = [
  { params: [11, 100000, 0], label: 'n = 100000，隨機' },
  { params: [12, 100000, 1], label: 'n = 100000，1 到 n 寫兩遍' },
  { params: [13, 100000, 2], label: 'n = 100000，由大到小再由小到大（總和最大，超過 int）' },
  { params: [14, 100000, 3], label: 'n = 100000，由小到大再由大到小（總和是 0）' },
  { params: [15, 100000, 5], label: 'n = 100000，由大到小寫兩遍' },
  { params: [16, 100000, 6], label: 'n = 100000，大致由大到小再由小到大' },
  { params: [17, 100000, 0], label: 'n = 100000，隨機' },
  { params: [18, 99999, 0], label: 'n = 99999，隨機' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 40, tests: s2 }, { points: 40, tests: s3 }] };
