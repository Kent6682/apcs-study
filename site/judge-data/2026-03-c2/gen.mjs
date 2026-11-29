import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20260332);

const lit = (t, shows) => ({ input: `${t.length} ${shows.length}\n${t.join(' ')}\n${shows.map((s) => s.join(' ')).join('\n')}\n` });

function random(n, m, tmax) {
  const t = Array.from({ length: n }, () => r.int(1, tmax));
  const shows = Array.from({ length: m }, () => {
    let a = r.int(1, tmax), b = r.int(1, tmax);
    if (a > b) [a, b] = [b, a];
    return [a, b];
  });
  return lit(t, shows);
}

// Subtask 1: n, m <= 1000.
const s1 = [
  lit([5], [[5, 5]]),
  lit([5], [[1, 4], [6, 9]]),                              // just before and just after
  lit([3, 3, 3], [[1, 3], [3, 3], [3, 8], [4, 8], [1, 2]]),   // both ends count
  lit([1, 100000000], [[1, 100000000], [2, 99999999], [1, 1], [100000000, 100000000]]),
  lit([10, 20, 30, 40], [[15, 35], [10, 40], [41, 50], [1, 9], [20, 20]]),
  random(10, 10, 20),
  random(1000, 1000, 100000000),
  random(1000, 1000, 50),                                  // many groups share a day
  lit(Array.from({ length: 1000 }, (_, i) => i + 1), Array.from({ length: 1000 }, () => [1, 1000])),   // 1000000 in total
  random(1000, 1, 1000),
];

// Subtask 2.
const s2 = [
  random(3000, 3000, 100000000),
  { params: [1, 100000, 100000, 100000000, 0], label: 'n = m = 100000，隨機' },
  { params: [2, 100000, 100000, 100000000, 1], label: 'n = m = 100000，每個表演都幾乎演滿全部的日子' },
  { params: [3, 100000, 100000, 100000000, 2], label: 'n = m = 100000，表演的期間很短' },
  { params: [4, 100000, 100000, 1000, 0], label: 'n = m = 100000，日期只到 1000' },
  { params: [5, 100000, 100000, 100000000, 3], label: 'n = m = 100000，旅行團集中在五個日期' },
  { params: [6, 100000, 1, 100000000, 1], label: 'n = 100000，m = 1' },
  { params: [7, 1, 100000, 100000000, 0], label: 'n = 1，m = 100000' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 40, tests: s1 }, { points: 60, tests: s2 }] };
