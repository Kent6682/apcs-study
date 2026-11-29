import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20190214);

/** sub: 1 (n <= 1000), 2 (no benches) or 3. Checks the promises of the statement. */
function lit(h, p, sub = 1) {
  const n = h.length;
  if (n < 1 || n > 1000 || p.length !== n) throw new Error('bad n');
  if (h.some((v) => !Number.isInteger(v) || v < 1 || v > 10000000) || p.some((v) => !Number.isInteger(v) || v < 0 || v > 10000000)) throw new Error('bad value');
  if (sub === 2 && p.some((v) => v !== 0)) throw new Error('subtask 2 has no benches');
  return { input: `${n}\n${h.join(' ')}\n${p.join(' ')}\n` };
}
/**
 * How many people are seen in all. The answer, or what a typical mistake would print:
 *  equal: somebody of the same height blocks too      noBench: the bench is forgotten
 *  count: the one who blocks is counted as seen       theirs: the people in front stand on their benches too
 */
function seen(h, p, slip = '') {
  let total = 0;
  for (let i = 0; i < h.length; i++) {
    const eye = h[i] + (slip === 'noBench' ? 0 : p[i]);
    let j = i - 1;
    while (j >= 0) {
      const front = h[j] + (slip === 'theirs' ? p[j] : 0);
      if (slip === 'equal' ? front >= eye : front > eye) break;
      j--;
    }
    total += i - j - 1 + (slip === 'count' && j >= 0 ? 1 : 0);
  }
  return total;
}
const arr = (n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));
/** A random queue on which every one of the listed mistakes prints something else than the answer. */
function telling(n, maxH, maxP, slips, sub = 1) {
  for (let tries = 0; tries < 20000; tries++) {
    const h = arr(n, 1, maxH), p = arr(n, 0, maxP);
    const right = seen(h, p);
    if (slips.every((slip) => seen(h, p, slip) !== right)) return lit(h, p, sub);
  }
  throw new Error(`no telling queue for ${n} ${slips}`);
}
const ALL = ['equal', 'noBench', 'count', 'theirs'];
const FLAT = ['equal', 'count'];                 // without benches the other two cannot go wrong

// Subtask 1: n <= 1000.
const s1 = [
  lit([7], [3]),
  lit([5, 4, 1, 1, 3], [0, 0, 4, 0, 1]),
  lit([5, 5, 5, 5], [0, 0, 0, 0]),               // equal heights do not block
  lit([9, 5, 1], [0, 0, 0]),
  lit([1, 5, 9], [0, 0, 0]),                     // everybody sees everybody in front
  lit([9, 5, 1], [0, 4, 8]),                     // the benches lift the eyes exactly to 9: 9 does not block
  lit([9, 5, 1], [0, 3, 7]),                     // one short: 9 blocks
  lit([10000000, 1, 1], [0, 10000000, 9999998]), // 10^7 + 1 sees over, 9999999 does not
  telling(8, 9, 5, ALL),
  telling(20, 20, 10, ALL),
  telling(100, 50, 30, ALL),
  telling(1000, 1000, 500, ALL),
  telling(1000, 10000000, 10000000, ['noBench', 'count', 'theirs']),
  telling(1000, 5, 3, ALL),
  telling(999, 100, 0, FLAT),
];

// Subtask 2: no benches.
const s2 = [
  lit([3, 3, 2, 3, 1, 3], [0, 0, 0, 0, 0, 0], 2),
  telling(1000, 30, 0, FLAT, 2),
  { params: [1, 200000, 0, 10000000, 0], label: 'n = 200000，隨機' },
  { params: [2, 200000, 0, 100, 0], label: 'n = 200000，身高只有 1 到 100' },
  { params: [3, 200000, 1, 10000000, 0], label: 'n = 200000，越來越矮' },
  { params: [4, 200000, 2, 10000000, 0], label: 'n = 200000，越來越高（答案超過 int）' },
  { params: [5, 200000, 3, 777, 0], label: 'n = 200000，全部一樣高' },
  { params: [6, 200000, 4, 10000000, 0], label: 'n = 200000，一段一段往下降' },
  { params: [7, 199999, 0, 3, 0], label: 'n = 199999，身高只有 1 到 3' },
];

// Subtask 3.
const s3 = [
  { params: [11, 200000, 0, 10000000, 10000000], label: 'n = 200000，隨機' },
  { params: [12, 200000, 2, 10000000, 100], label: 'n = 200000，越來越高' },
  { params: [13, 200000, 1, 10000000, 10000000], label: 'n = 200000，越來越矮，板凳隨機' },
  { params: [14, 200000, 1, 10000000, 2000000], label: 'n = 200000，越來越矮，板凳不高' },
  { params: [15, 200000, 5, 10000000, 0], label: 'n = 200000，越來越矮，站上板凳剛好和前面某個人差不多高' },
  { params: [16, 200000, 1, 10000000, 5000000], label: 'n = 200000，越來越矮，板凳中等' },
  { params: [17, 200000, 3, 5000000, 10], label: 'n = 200000，全部一樣高' },
  { params: [18, 200000, 4, 10000000, 100000], label: 'n = 200000，一段一段往下降' },
  { params: [19, 200000, 4, 100000, 3000], label: 'n = 200000，一段一段往下降，板凳不高' },
  { params: [20, 200000, 5, 400000, 0], label: 'n = 200000，身高每次只降 1 或 2' },
  { params: [21, 199999, 5, 10000000, 0], label: 'n = 199999，越來越矮，站上板凳和前面某個人差不多高' },
  { params: [22, 200000, 1, 10000000, 0], label: 'n = 200000，越來越矮，沒有板凳' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 30, tests: s2 }, { points: 50, tests: s3 }] };
