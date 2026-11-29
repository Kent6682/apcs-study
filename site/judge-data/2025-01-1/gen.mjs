import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20250111);
const lit = (a, b, times) => ({ input: `${a} ${b}\n${times.length}\n${times.join(' ')}\n` });
const random = (a, b, n, max = 1000) => lit(a, b, Array.from({ length: n }, () => r.int(1, max)));

// Subtask 1: a = b = 10 and one rider.
const s1 = [
  lit(10, 10, [9]),      // last second of green
  lit(10, 10, [10]),     // the light has just turned red: wait 10
  lit(10, 10, [11]),
  lit(10, 10, [19]),     // one second of red left
  lit(10, 10, [20]),     // a new round starts: green
  lit(10, 10, [1]),
  lit(10, 10, [1000]),
  lit(10, 10, [990]),
  lit(10, 10, [555]),
  lit(10, 10, [r.int(1, 1000)]),
];

// Subtask 2.
const s2 = [
  lit(1, 1, [1, 2, 3, 4, 5]),                    // odd times are red
  lit(100, 100, [100, 199, 200, 99, 1000]),
  lit(3, 7, [3, 20, 9]),
  lit(1, 100, Array.from({ length: 30 }, (_, i) => i + 1)),     // almost always red
  lit(100, 1, Array.from({ length: 30 }, (_, i) => 101 * (i % 9 + 1) - 1)),   // always the single red second
  random(7, 5, 30),
  random(100, 100, 30),
  random(13, 87, 30),
  random(1, 1, 30),
  random(60, 40, 30, 99),
  random(29, 31, 1),
  lit(37, 63, Array(30).fill(1000)),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
