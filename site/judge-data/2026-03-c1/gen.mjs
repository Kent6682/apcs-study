import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20260331);

const lit = (w, queries) => ({ input: `${w.length} ${queries.length}\n${w.join(' ')}\n${queries.map((q) => q.join(' ')).join('\n')}\n` });

function random(n, m, wmax, short = false) {
  const w = Array.from({ length: n }, () => r.int(1, wmax));
  const queries = Array.from({ length: m }, () => {
    let l = r.int(1, n), rr = short ? Math.min(n, l + r.int(0, 5)) : r.int(1, n);
    if (l > rr) [l, rr] = [rr, l];
    let a = r.int(1, 10), b = r.int(1, 10);
    if (a > b) [a, b] = [b, a];
    return [l, rr, a, b];
  });
  return lit(w, queries);
}

// Subtask 1: n, m <= 1000.
const s1 = [
  lit([7], [[1, 1, 1, 1], [1, 1, 1, 10], [1, 1, 10, 10]]),
  lit([1, 1, 1, 1, 1, 1], [[1, 6, 1, 1], [1, 6, 1, 2], [1, 6, 1, 5], [2, 5, 1, 1], [3, 3, 1, 1]]),   // the target is hit exactly
  lit([5, 5, 5, 5], [[1, 4, 1, 3], [1, 4, 1, 1], [1, 4, 3, 4], [2, 4, 1, 2]]),
  lit([1, 1, 1, 100], [[1, 4, 1, 10], [1, 4, 1, 1], [1, 3, 1, 1], [4, 4, 5, 6]]),                    // one big number at the end
  lit([10000, 1, 1, 1], [[1, 4, 1, 1], [2, 4, 1, 1], [1, 4, 1, 10]]),
  random(10, 20, 9),
  random(1000, 1000, 10000),
  random(1000, 1000, 3),
  random(1000, 1000, 10000, true),
  lit(Array(1000).fill(10000), Array.from({ length: 1000 }, (_, i) => [1, 1000, (i % 10) + 1, 10])),   // whole range every time
];

// Subtask 2. The answers are 100000 lines long, so they are compared by digest.
const s2 = [
  random(2000, 2000, 10000),
  { params: [1, 100000, 100000, 10000, 0], label: 'n = m = 100000，隨機區間', digest: true },
  { params: [2, 100000, 100000, 10000, 1], label: 'n = m = 100000，每個區間都幾乎涵蓋整個序列', digest: true },
  { params: [3, 100000, 100000, 1, 1], label: 'n = m = 100000，每個數都是 1，區間很長', digest: true },
  { params: [4, 100000, 100000, 10000, 2], label: 'n = m = 100000，區間很短', digest: true },
  { params: [5, 100000, 100000, 3, 1], label: 'n = m = 100000，每個數是 1 到 3，區間很長', digest: true },
  { params: [8, 100000, 100000, 10000, 1], label: 'n = m = 100000，區間很長，另一組資料', digest: true },
  { params: [6, 99999, 100000, 10000, 1], label: 'n = 99999，m = 100000，區間很長', digest: true },
  { params: [7, 100000, 5, 10000, 1], label: 'n = 100000，m = 5', digest: true },
];

export default { genFile: 'gen.h', subtasks: [{ points: 40, tests: s1 }, { points: 60, tests: s2 }] };
