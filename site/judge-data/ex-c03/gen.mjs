import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261211);
const lit = (t) => ({ input: `${t.length}\n${t.join(' ')}\n` });
const random = (n, lo, hi) => lit(Array.from({ length: n }, () => r.int(lo, hi)));

// Subtask 1: n <= 1000.
const s1 = [
  lit([5]),
  lit([1, 2]),
  lit([2, 1]),
  lit([3, 3]),                                           // equal is not warmer
  lit([2, 7, 3, 5, 4, 6]),
  lit([9, 1, 1, 1, 10]),
  lit([5, 4, 3, 2, 1, 6]),                               // everybody waits for the last day
  lit([1, 3, 2, 3, 1, 4]),
  random(1000, 1, 1000000000),
  random(1000, 1, 3),                                    // many equal temperatures
  lit(Array.from({ length: 1000 }, (_, i) => 1000 - i)),
  lit(Array.from({ length: 1000 }, (_, i) => (i === 999 ? 5000 : 1000 - i))),
];

// Subtask 2: n <= 200000.
const s2 = [
  { params: [1, 200000, 0, 1000000000], label: 'n = 200000，隨機' },
  { params: [2, 200000, 0, 5], label: 'n = 200000，氣溫只有 1 到 5' },
  { params: [3, 200000, 1, 0], label: 'n = 200000，越來越冷，沒有一天等得到' },
  { params: [4, 200000, 2, 0], label: 'n = 200000，越來越熱，每天都只等 1 天' },
  { params: [5, 200000, 3, 0], label: 'n = 200000，越來越冷，最後一天最熱（總和超過 int）' },
  { params: [6, 200000, 4, 0], label: 'n = 200000，每天一樣熱' },
  { params: [7, 200000, 5, 500], label: 'n = 200000，一段一段變冷，每段比前一段熱一點' },
  { params: [8, 199999, 5, 3], label: 'n = 199999，很短的一段一段變冷' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 40, tests: s1 }, { points: 60, tests: s2 }] };
