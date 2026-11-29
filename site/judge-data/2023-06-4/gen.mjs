import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20230614);

/**
 * Checks the promises of the statement.
 * start: kinds owned at the start; need[i], give[i]: the kinds box i asks for and holds.
 */
function lit(m, start, need, give) {
  const n = need.length, k = need[0].length;
  if (n < 1 || n > 100000 || m < 1 || m > 100000 || k < 1 || k > 5 || k > m) throw new Error('bad n, m or k');
  if (give.length !== n) throw new Error('need and give differ in length');
  const kinds = (list, size) => {
    if (list.length !== size || new Set(list).size !== size) throw new Error(`bad list ${list}`);
    if (list.some((v) => !Number.isInteger(v) || v < 0 || v >= m)) throw new Error(`bad kind in ${list}`);
  };
  kinds(start, start.length);
  if (start.length < 1) throw new Error('no starting key');
  const uses = Array(m).fill(0);
  for (let i = 0; i < n; i++) {
    kinds(need[i], k);
    kinds(give[i], k);
    for (const v of need[i]) if (++uses[v] > 60) throw new Error(`kind ${v} is needed by more than 60 boxes`);
  }
  const rows = (a) => a.map((row) => row.join(' ')).join('\n');
  return { input: `${n} ${m} ${k}\n${start.length} ${start.join(' ')}\n${rows(need)}\n${rows(give)}\n` };
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * The builder of gen.h, for inputs small enough to write out. order: 0 shuffled, 1 backwards, 2 forwards.
 * dead: this many key kinds are in no box; a share lostP of the boxes ask for one of them.
 * cascade: whether those boxes hold kinds found nowhere else (so that more boxes stay shut).
 */
function chain(n, m, k, t, order, newP, recentP, lostP, dead = 0, cascade = true) {
  const ids = shuffle(Array.from({ length: m }, (_, i) => i));
  const usable = m - dead;   // ids[usable ..] are in no box at all
  const pool = ids.slice(0, t);
  let nextNew = t;
  const uses = Array(m).fill(0);
  const ord = Array.from({ length: n }, (_, i) => (order === 1 ? n - 1 - i : i));
  if (order === 0) shuffle(ord);
  const need = Array(n), give = Array(n);
  for (const box of ord) {
    const lost = r.next() < lostP;
    const req = [];
    while (req.length < k) {
      let key = -1;
      for (let attempt = 0; attempt < 40 && key < 0; attempt++) {
        let cand;
        if (lost && req.length === 0) cand = dead > 0 ? ids[r.int(usable, m - 1)] : r.int(0, m - 1);
        else if (r.next() < recentP) cand = pool[pool.length - r.int(1, Math.min(pool.length, 2 * k))];
        else cand = pool[r.int(0, pool.length - 1)];
        if (uses[cand] < 60 && !req.includes(cand)) key = cand;
      }
      for (let cand = 0; cand < m && key < 0; cand++) if (uses[cand] < 60 && !req.includes(cand)) key = cand;
      if (key < 0) throw new Error('no key kind has room left');
      req.push(key);
      uses[key]++;
    }
    const got = [];
    while (got.length < k) {
      let key = -1;
      if (nextNew < usable && r.next() < (lost ? (cascade ? 0.9 : 0) : newP)) {
        key = ids[nextNew++];
        pool.push(key);
      }
      for (let attempt = 0; attempt < 40 && key < 0; attempt++) {
        const cand = pool[r.int(0, pool.length - 1)];
        if (!got.includes(cand)) key = cand;
      }
      for (let i = 0; i < usable && key < 0; i++) if (!got.includes(ids[i])) key = ids[i];
      got.push(key);
    }
    need[box] = req;
    give[box] = got;
  }
  return lit(m, ids.slice(0, t), need, give);
}

const col = (list) => list.map((v) => [v]);

// Subtask 1: k = 1, n and m at most 100.
const s1 = [
  lit(1, [0], [[0]], [[0]]),
  lit(2, [0], [[1]], [[0]]),                                   // the only box needs a key nobody has
  lit(3, [0], col([2, 1, 0]), col([0, 2, 1])),                 // a chain against box order
  lit(4, [0], col([1, 2, 3]), col([2, 3, 1])),                 // three boxes that would open each other, but none can start
  lit(3, [0, 1, 2], col([0, 0, 1, 1, 2, 2]), col([0, 1, 2, 0, 1, 2])),
  lit(2, [1], col([1, 1, 1, 0]), col([1, 1, 1, 1])),           // the key found again and again changes nothing
  lit(5, [4], col([4, 0, 0, 1, 2, 3]), col([0, 1, 2, 4, 4, 4])),   // one key opens two boxes
  lit(100, [0], col(Array.from({ length: 100 }, (_, i) => 99 - i)), col(Array.from({ length: 100 }, (_, i) => (100 - i) % 100))),   // box 99 first, then 98, ... down to 0
  chain(100, 100, 1, 1, 0, 0.9, 0.5, 0),
  chain(100, 100, 1, 3, 0, 0.6, 0.3, 0.2, 10),
  chain(100, 100, 1, 1, 1, 0.9, 0.9, 0.1, 5),
  chain(100, 100, 1, 2, 2, 0.8, 0.8, 0.4, 20),
  chain(60, 1, 1, 1, 0, 0, 0, 0),                              // one kind of key, needed by 60 boxes
];

// Subtask 2: k = 1.
const s2 = [
  chain(2000, 2000, 1, 1, 0, 0.9, 0.7, 0.05, 50),
  { params: [1, 100000, 100000, 1, 1, 0, 950, 600, 0, 0, 0], label: 'n = m = 10^5，k = 1，全部打得開' },
  { params: [2, 100000, 100000, 1, 1, 1, 1000, 1000, 0, 0, 0], label: 'n = m = 10^5，k = 1，從最後一個寶盒一路開回來' },
  { params: [3, 100000, 100000, 1, 5, 1, 950, 1000, 300, 1000, 0], label: 'n = m = 10^5，k = 1，很長的一串，另外三成打不開' },
  { params: [4, 100000, 100000, 1, 100, 0, 700, 300, 200, 5000, 1], label: 'n = m = 10^5，k = 1，一開始有 100 種鑰匙' },
  { params: [5, 100000, 100000, 1, 3, 1, 1000, 1000, 100, 1000, 0], label: 'n = m = 10^5，k = 1，很長的一串，另外一成打不開' },
  { params: [6, 100000, 2000, 1, 3, 0, 500, 200, 100, 300, 1], label: 'n = 10^5，m = 2000，k = 1' },
  { params: [7, 100000, 100000, 1, 50000, 0, 300, 0, 400, 3000, 1], label: 'n = m = 10^5，k = 1，一開始就有一半的鑰匙' },
  { params: [8, 99999, 100000, 1, 1, 2, 1000, 1000, 0, 0, 0], label: 'n = 99999，k = 1，照編號一路開下去' },
];

// Subtask 3.
const s3 = [
  lit(3, [0, 1], [[0, 1], [1, 2]], [[1, 2], [0, 1]]),          // the second box needs the key from the first
  lit(3, [0], [[0, 1], [0, 2]], [[2, 1], [1, 0]]),             // each has one of two keys: neither opens
  lit(4, [0, 1], [[0, 2], [1, 3], [0, 1]], [[1, 3], [0, 2], [2, 3]]),   // only the last box can start; then both others open
  lit(5, [0, 1, 2, 3, 4], [[0, 1, 2, 3, 4]], [[4, 3, 2, 1, 0]]),
  lit(6, [0, 1, 2], [[0, 1, 2], [0, 3, 4], [1, 2, 5]], [[3, 4, 5], [1, 2, 5], [0, 1, 2]]),
  chain(100, 60, 5, 5, 1, 0.4, 0.6, 0.1, 6),
  chain(2000, 3000, 3, 3, 0, 0.5, 0.5, 0.05, 100),
  { params: [11, 100000, 100000, 5, 5, 0, 190, 500, 150, 1000, 0], label: 'n = m = 10^5，k = 5，一成五的寶盒缺一種永遠拿不到的鑰匙' },
  { params: [12, 100000, 100000, 5, 5, 1, 195, 900, 0, 0, 0], label: 'n = m = 10^5，k = 5，從最後一個寶盒一路開回來' },
  { params: [13, 100000, 100000, 5, 5, 1, 195, 950, 250, 1000, 0], label: 'n = m = 10^5，k = 5，很長的一串，另外四分之一打不開' },
  { params: [14, 100000, 100000, 2, 2, 1, 480, 950, 400, 2000, 0], label: 'n = m = 10^5，k = 2，很長的一串，另外四成打不開' },
  { params: [15, 100000, 100000, 3, 10, 0, 300, 400, 100, 3000, 1], label: 'n = m = 10^5，k = 3' },
  { params: [16, 100000, 100000, 5, 1000, 0, 150, 200, 300, 6000, 1], label: 'n = m = 10^5，k = 5，一開始有 1000 種鑰匙' },
  { params: [18, 100000, 100000, 5, 50000, 0, 100, 0, 500, 10000, 1], label: 'n = m = 10^5，k = 5，一開始就有一半的鑰匙' },
  { params: [19, 100000, 100000, 4, 4, 2, 240, 800, 200, 1000, 0], label: 'n = m = 10^5，k = 4，照編號一路開下去，另外兩成打不開' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 20, tests: s2 }, { points: 60, tests: s3 }] };
