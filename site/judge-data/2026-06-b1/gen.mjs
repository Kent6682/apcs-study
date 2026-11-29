import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20260621);

const test = (students, x, y) => ({ input: `${students.length}\n${students.map((s) => `${s.length} ${s.join(' ')}`).join('\n')}\n${x} ${y}\n` });
const scores = (lo, hi) => Array.from({ length: r.int(3, 10) }, () => r.int(lo, hi));
const klass = (n, lo, hi) => Array.from({ length: n }, () => scores(lo, hi));

// Subtask 1: a single student.
const s1 = [
  test([[100, 0, 50]], 1, 1),
  test([[100, 0, 50]], 0, 0),
  test([[70, 70, 71, 100]], 1, 0),       // 70.33 after dropping the top
  test([[0, 99, 100, 100]], 0, 1),       // only one of the two 100s would go with x = 1; here the 0 goes
  test([[100, 100, 100, 100, 99]], 1, 1),
  test([scores(0, 100)], 1, 1),
  test([scores(0, 100)], 1, 0),
  test([Array(10).fill(0)], 1, 1),
];

// Subtask 2: nothing is dropped.
const s2 = [
  test([[60, 61, 61], [61, 61, 60], [59, 62, 62]], 0, 0),   // 60, 60, 61
  test([[80, 80, 81], [80, 81, 81], [100, 100, 41]], 0, 0), // 80, 80, 80: lowest number wins
  test(klass(100, 0, 100), 0, 0),
  test(klass(100, 60, 64), 0, 0),        // many equal averages
  test(klass(50, 0, 100), 0, 0),
  test([[0, 0, 0], [0, 0, 0]], 0, 0),
];

// Subtask 3.
const s3 = [
  test([[10, 90, 50], [49, 49, 100], [0, 51, 51]], 1, 1),   // one score left each: 50, 49, 51
  test([[90, 90, 0, 0], [45, 45, 45, 45]], 1, 1),           // both average 45
  test([[100, 100, 0], [66, 67, 67]], 0, 1),                // 100 against 67
  test([[100, 100, 0], [66, 67, 67]], 1, 0),                // 50 against 66
  test(klass(100, 0, 100), 1, 1),
  test(klass(100, 0, 100), 1, 0),
  test(klass(100, 0, 100), 0, 1),
  test(klass(100, 70, 74), 1, 1),
  test(Array.from({ length: 100 }, () => Array.from({ length: 3 }, () => r.int(0, 100))), 1, 1),   // k = 3: only the middle score counts
  test(klass(100, 98, 100), 1, 1),
];

export default {
  subtasks: [
    { points: 20, tests: s1 },
    { points: 30, tests: s2 },
    { points: 50, tests: s3 },
  ],
};
