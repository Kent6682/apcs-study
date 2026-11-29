import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20230114);

/** acts: [start, end]. Checks the promises of the statement. */
function lit(k, acts) {
  const n = acts.length;
  if (n < 1 || n > 100000 || k < 1 || k > 100) throw new Error('bad N or K');
  for (const [a, b] of acts) if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || a > b || b > 100000000) throw new Error(`bad activity ${a} ${b}`);
  return { input: `${n} ${k}\n${acts.map((x) => x[0]).join(' ')}\n${acts.map((x) => x[1]).join(' ')}\n` };
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const random = (n, k, maxCoord, maxLen) =>
  lit(k, Array.from({ length: n }, () => {
    const len = r.int(0, maxLen);
    const start = r.int(0, maxCoord - len);
    return [start, start + len];
  }));
/** Short and long activities mixed: which machine gets the next one matters. */
const mixed = (n, k, maxCoord, maxLen) =>
  lit(k, Array.from({ length: n }, () => {
    const len = r.int(0, 1) ? r.int(0, Math.floor(maxLen / 30) + 1) : r.int(Math.floor(maxLen / 2), maxLen);
    const start = r.int(0, maxCoord - len);
    return [start, start + len];
  }));

/** How many activities are held when each one goes to the machine picked by `choose` among those free in time. */
function greedy(k, acts, choose) {
  const sorted = acts.slice().sort((x, y) => x[1] - y[1] || x[0] - y[0]);
  const busy = Array(k).fill(-1);
  let held = 0;
  for (const [start, finish] of sorted) {
    const free = busy.map((b, i) => [b, i]).filter(([b]) => b < start);
    if (!free.length) continue;
    busy[choose(free)[1]] = finish;
    held++;
  }
  return held;
}
const latest = (free) => free.reduce((x, y) => (y[0] > x[0] ? y : x));
const earliest = (free) => free.reduce((x, y) => (y[0] < x[0] ? y : x));
/** Random activities for which giving the machine that has been free longest holds fewer than the right choice. */
function tricky(n, k, maxCoord, maxLen) {
  for (let attempt = 0; attempt < 3000; attempt++) {
    const acts = Array.from({ length: n }, () => {
      const len = r.int(0, 1) ? r.int(0, Math.floor(maxLen / 30) + 1) : r.int(Math.floor(maxLen / 2), maxLen);
      const start = r.int(0, maxCoord - len);
      return [start, start + len];
    });
    if (greedy(k, acts, latest) !== greedy(k, acts, earliest)) return lit(k, acts);
  }
  throw new Error('no tricky input found');
}

// Subtask 1: one machine, N <= 100.
const s1 = [
  lit(1, [[5, 5]]),
  lit(1, [[0, 0], [0, 0]]),                       // the same moment twice: one of them
  lit(1, [[2, 5], [5, 10]]),                      // both need time 5
  lit(1, [[2, 5], [6, 10]]),
  lit(1, [[0, 100000000], [1, 2], [3, 4], [5, 6]]),   // one long activity against three short ones
  lit(1, [[1, 10], [2, 3], [4, 5], [6, 20]]),     // sorting by start would take [1, 10] first
  lit(1, [[1, 3], [2, 4], [3, 5], [4, 6], [5, 7]]),
  lit(1, shuffle(Array.from({ length: 100 }, (_, i) => [i * 3, i * 3 + 3]))),   // each touches the next: every other one
  lit(1, shuffle(Array.from({ length: 100 }, (_, i) => [i * 3, i * 3 + 2]))),   // all 100 fit
  random(100, 1, 300, 20),
  random(100, 1, 100000000, 3000000),
  random(100, 1, 50, 50),
  mixed(100, 1, 1000, 300),
  random(100, 1, 10, 2),
];

// Subtask 2: one machine.
const s2 = [
  random(3000, 1, 100000, 200),
  { params: [1, 100000, 1, 0, 100000000, 5000], label: 'N = 100000，K = 1，短的活動' },
  { params: [2, 100000, 1, 0, 100000000, 100000000], label: 'N = 100000，K = 1，長短都有' },
  { params: [3, 100000, 1, 1, 60000, 0], label: 'N = 100000，K = 1，每個活動只有一個時間點' },
  { params: [4, 100000, 1, 2, 100000000, 0], label: 'N = 100000，K = 1，前一個的結束剛好是下一個的開始' },
  { params: [5, 100000, 1, 3, 100000000, 100000], label: 'N = 100000，K = 1，一半很短一半很長' },
  { params: [6, 100000, 1, 4, 100000000, 7], label: 'N = 100000，K = 1，全部是同一個時段' },
  { params: [7, 99999, 1, 0, 1000, 30], label: 'N = 99999，K = 1，時間擠在 0 到 1000' },
];

// Subtask 3.
const s3 = [
  lit(2, [[0, 0], [0, 0], [0, 0]]),
  lit(2, [[2, 5], [5, 10], [5, 5]]),              // three activities all need time 5
  lit(100, [[1, 1]]),
  lit(2, [[1, 2], [1, 5], [3, 6], [6, 9], [7, 9]]),   // all five, if the right machine takes each
  lit(2, [[1, 2], [1, 5], [6, 7], [4, 8]]),       // [6, 7] must go after [1, 5], leaving the other machine for [4, 8]
  lit(3, [[0, 4], [1, 5], [2, 6], [3, 7], [5, 9], [6, 10], [7, 11], [8, 12]]),
  lit(2, shuffle(Array.from({ length: 60 }, (_, i) => [i * 2, i * 2 + 2]))),    // a chain of touching activities on two machines
  tricky(12, 2, 40, 20),
  tricky(30, 2, 100, 40),
  tricky(100, 3, 300, 100),
  tricky(100, 2, 500, 200),
  tricky(2000, 5, 20000, 3000),
  tricky(2000, 30, 5000, 2500),
  { params: [11, 100000, 100, 0, 100000000, 100000000], label: 'N = 100000，K = 100，長短都有' },
  { params: [12, 100000, 100, 0, 100000, 20000], label: 'N = 100000，K = 100，時間擠在一起' },
  { params: [13, 100000, 2, 3, 100000000, 200000], label: 'N = 100000，K = 2，一半很短一半很長' },
  { params: [14, 100000, 7, 3, 1000000, 100000], label: 'N = 100000，K = 7，一半很短一半很長' },
  { params: [15, 100000, 50, 3, 100000000, 50000000], label: 'N = 100000，K = 50' },
  { params: [16, 100000, 100, 1, 300, 0], label: 'N = 100000，K = 100，每個活動只有一個時間點' },
  { params: [17, 100000, 9, 2, 100000000, 0], label: 'N = 100000，K = 9，前一個的結束剛好是下一個的開始' },
  { params: [18, 100000, 100, 4, 100000000, 9], label: 'N = 100000，K = 100，全部是同一個時段' },
  { params: [19, 100000, 3, 0, 100000000, 1000], label: 'N = 100000，K = 3，短的活動' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 20, tests: s2 }, { points: 60, tests: s3 }] };
