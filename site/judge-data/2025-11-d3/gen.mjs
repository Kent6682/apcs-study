import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20251113);

const lit = (p) => {
  if ([...p].sort((a, b) => a - b).some((v, i) => v !== i + 1)) throw new Error(`not a permutation: ${p}`);
  return { input: `${p.length}\n${p.join(' ')}\n` };
};

function shuffled(n) {
  const a = Array.from({ length: n }, (_, i) => i + 1);
  for (let i = n - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** 1 at the left end, 2 at the right end, 3 next to 1, ... */
function ends(n) {
  const p = Array(n);
  let lo = 0, hi = n - 1;
  for (let v = 1; v <= n; v++) p[v % 2 ? lo++ : hi--] = v;
  return p;
}

// Subtask 1: n <= 100.
const s1 = [
  lit([1]),
  lit([2, 1]),
  lit([1, 2]),
  lit([2, 3, 1]),                     // 1 at the bottom, then 2 and 3 come back in order
  lit([3, 1, 2, 5, 4]),
  lit(Array.from({ length: 100 }, (_, i) => i + 1)),     // sorted: 100
  lit(Array.from({ length: 100 }, (_, i) => 100 - i)),   // reversed: 199
  lit(ends(100)),
  lit(shuffled(100)),
  lit(shuffled(100)),
  lit(shuffled(37)),
  lit(ends(99)),
];

// Subtask 2.
const s2 = [
  lit(shuffled(2000)),
  { params: [1, 100000, 0], label: 'n = 100000，隨機排列' },
  { params: [2, 100000, 1], label: 'n = 100000，已經由小到大排好' },
  { params: [3, 100000, 2], label: 'n = 100000，由大到小' },
  { params: [4, 100000, 3], label: 'n = 100000，1 在最上面、2 在最下面、3 在第二個……' },
  { params: [5, 100000, 4], label: 'n = 100000，幾乎排好，只有少數幾個換了位置' },
  { params: [6, 100000, 5], label: 'n = 100000，兩段遞增的數字交錯排列' },
  { params: [7, 99999, 0], label: 'n = 99999，隨機排列' },
  { params: [8, 99999, 3], label: 'n = 99999，兩端交替' },
  { params: [9, 100000, 6], label: 'n = 100000，1 在最下面、2 在最上面、3 在倒數第二個……' },
  { params: [10, 99998, 6], label: 'n = 99998，兩端交替，從最下面開始' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
