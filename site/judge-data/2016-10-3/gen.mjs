/** sub: 1 (N <= 100, M <= 10, K = N-1), 2 (N <= 10000, K = N-1), 3 (K = N-1) or 4. Checks the promises of the statement. */
function lit(n, m, k, sub = 4) {
  if (![n, m, k].every(Number.isInteger) || n < 2 || n > 200000 || m < 1 || m > 1000000 || k < 1 || k >= n) throw new Error('bad input');
  if (sub <= 3 && k !== n - 1) throw new Error('K must be N - 1');
  if ((sub === 1 && (n > 100 || m > 10)) || (sub === 2 && n > 10000)) throw new Error('too large for the subtask');
  return { input: `${n} ${m} ${k}\n` };
}
const last = (n, m, sub) => lit(n, m, n - 1, sub);

// Subtask 1.
const s1 = [
  last(5, 2, 1), last(2, 1, 1), last(2, 2, 1), last(2, 7, 1), last(3, 10, 1),
  last(10, 1, 1), last(10, 3, 1), last(100, 10, 1), last(99, 9, 1), last(64, 2, 1),
];

// Subtask 2.
const s2 = [
  last(10000, 1000000, 2), last(10000, 1, 2), last(10000, 2, 2), last(9999, 999983, 2),
  last(8192, 2, 2), last(10000, 9999, 2), last(7, 1000000, 2), last(1234, 56789, 2),
];

// Subtask 3.
const s3 = [
  last(200000, 1000000, 3), last(200000, 1, 3), last(200000, 2, 3), last(199999, 999983, 3),
  last(200000, 199999, 3), last(131072, 2, 3), last(150000, 7, 3),
  last(200000, 5, 3), last(200000, 1000, 3), last(199998, 3, 3),
];

// Subtask 4.
const s4 = [
  lit(5, 2, 2), lit(5, 2, 3), lit(8, 3, 6), lit(6, 3, 2), lit(4, 1, 3), lit(5, 7, 1),
  lit(200000, 1000000, 1), lit(200000, 1000000, 100000), lit(200000, 999999, 199998),
  lit(200000, 3, 1), lit(200000, 1, 123456), lit(199999, 777777, 150000),
  lit(100000, 99991, 99998),
  lit(200000, 1, 199990), lit(200000, 2, 190000), lit(199999, 1, 180000),
];

export default {
  subtasks: [{ points: 20, tests: s1 }, { points: 30, tests: s2 }, { points: 20, tests: s3 }, { points: 30, tests: s4 }],
};
