import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261133);

const lit = (t, m, queries) => ({ input: `${t} ${m} ${queries.length}\n${queries.join(' ')}\n` });
const queries = (q, max) => Array.from({ length: q }, () => r.int(1, r.next() < 0.5 ? max : Math.max(1, Math.floor(max / 100))));

// Subtask 1: t <= 100, m <= 10, q <= 100, a <= 10^6.
const s1 = [
  lit(1, 0, [1, 2, 1000000]),
  lit(1, 10, queries(100, 3000)),            // 1 -> 2 -> 1 is a loop
  lit(2, 10, queries(100, 5000)),
  lit(100, 10, queries(100, 1000000)),
  lit(99, 10, queries(100, 200000)),
  lit(8, 10, queries(100, 20000)),           // 8 = (3 * 5 + 1) / 2: branches early
  lit(27, 7, queries(100, 6000)),
  lit(64, 9, [1, 2, 3, 63, 64, 65, 32768, 32769, 999999, 1000000]),
  lit(5, 1, [1, 3, 4, 6, 7, 8, 10, 11]),     // reachable: 3, 5, 10
  lit(50, 10, Array.from({ length: 100 }, (_, i) => 1 + i * 997)),
];

const E18 = 1_000_000_000_000_000_000;

// Subtask 2.
const s2 = [
  // Written as text: these are too large to be exact as JavaScript numbers.
  lit(1000000000, 31, ['1', '1000000000', '1000000000000000000', '999999999999999999', '500000000000000001']),
  { params: [1, 1000000000, 31, 1000, 60, E18], label: 't = 10^9，m = 31，q = 1000，a 最大 10^18' },
  { params: [2, 1, 31, 1000, 60, E18], label: 't = 1，m = 31，q = 1000，a 最大 10^18' },
  { params: [3, 999999998, 31, 1000, 60, E18], label: 't = 999999998，m = 31，q = 1000' },
  { params: [4, 137, 31, 2000, 39, 300000000000], label: 't = 137，m = 31，q = 2000（可行的數最多的情況之一）' },
  { params: [10, 27, 31, 300, 36, 100000000000], label: 't = 27，m = 31：3 的倍數只能一直乘 2' },
  { params: [5, 5, 20, 9999, 23, 6000000], label: 't = 5，m = 20，q = 9999' },
  { params: [6, 1000000000, 0, 500, 60, E18], label: 't = 10^9，m = 0' },
  { params: [7, 2, 31, 2000, 33, 5000000000], label: 't = 2，m = 31，q = 2000' },
  { params: [8, 536870912, 31, 1000, 60, E18], label: 't = 2^29，m = 31，q = 1000' },
  { params: [9, 77777777, 25, 2000, 52, 3000000000000000], label: 't = 77777777，m = 25，q = 2000' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
