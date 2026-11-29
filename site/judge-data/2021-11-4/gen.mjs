import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20211114);

/** Can the people be put in two groups so that every pair is split? */
function splittable(n, pairs) {
  const adj = Array.from({ length: n }, () => []);
  for (const [x, y] of pairs) {
    adj[x].push(y);
    adj[y].push(x);
  }
  const colour = Array(n).fill(-1);
  for (let s = 0; s < n; s++) {
    if (colour[s] !== -1) continue;
    colour[s] = 0;
    const todo = [s];
    while (todo.length) {
      const u = todo.pop();
      for (const v of adj[u]) {
        if (colour[v] === -1) {
          colour[v] = 1 - colour[u];
          todo.push(v);
        } else if (colour[v] === colour[u]) return false;
      }
    }
  }
  return true;
}

/**
 * known: the pairs that are left; reports: one list of pairs per investigator.
 * limit 1: n, m <= 100, p <= 20, exactly one wrong report; limit 2: n, m <= 5000, p <= 200.
 * Checks the promises of the statement, including that every report without a
 * clash agrees with one common way of splitting the people.
 */
function lit(n, known, reports, limit = 3) {
  const m = known.length, p = reports.length, k = reports[0].length;
  const maxN = limit === 1 ? 100 : limit === 2 ? 5000 : 20000;
  if (n < 1 || n > maxN || m < 1 || m > maxN || p < 2 || p > (limit === 1 ? 20 : limit === 2 ? 200 : 10000) || k < 1 || k > 20) throw new Error('bad sizes');
  const seen = Array(n).fill(0);
  for (const [x, y] of [...known, ...reports.flat()]) {
    if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0 || x >= n || y >= n || x === y) throw new Error(`bad pair ${x} ${y}`);
    seen[x]++;
    seen[y]++;
  }
  if (Math.max(...seen) > 150) throw new Error('somebody is named more than 150 times');
  if (!splittable(n, known)) throw new Error('the known pairs clash');
  let wrong = 0, honest = known.slice();
  for (const rep of reports) {
    if (rep.length !== k) throw new Error('reports of different lengths');
    if (splittable(n, [...known, ...rep])) honest = honest.concat(rep);
    else wrong++;
  }
  if (wrong < 1 || wrong > 3 || (limit === 1 && wrong !== 1)) throw new Error(`${wrong} wrong reports`);
  if (!splittable(n, honest)) throw new Error('the honest reports do not fit one split');
  const line = (pairs) => pairs.map((q) => q.join(' ')).join(' ');
  return { input: `${n} ${m}\n${line(known)}\n${p} ${k}\n${reports.map(line).join('\n')}\n` };
}

/** The builder of gen.h, for inputs small enough to write out. kind as in gen.h. */
function build(n, m, p, k, wrong, kind, limit) {
  const group = Array.from({ length: n }, (_, i) => (i === 0 ? 0 : i === 1 ? 1 : r.int(0, 1)));
  const side = [group.flatMap((g, i) => (g === 0 ? [i] : [])), group.flatMap((g, i) => (g === 1 ? [i] : []))];
  const named = Array(n).fill(0);
  const member = (g) => {
    let x = 0;
    for (let attempt = 0; attempt < 30; attempt++) {
      x = side[g][r.int(0, side[g].length - 1)];
      if (named[x] < 140) break;
    }
    named[x]++;
    return x;
  };
  const cross = () => (r.int(0, 1) ? [member(0), member(1)] : [member(1), member(0)]);
  const known = Array.from({ length: m }, cross);
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  for (const [x, y] of known) parent[find(x)] = find(y);
  const bad = new Set();
  while (bad.size < Math.min(wrong, p)) bad.add(r.int(0, p - 1));
  const reports = [];
  for (let q = 0; q < p; q++) {
    const rep = Array.from({ length: k }, cross);
    if (bad.has(q)) {
      const want = kind === 3 ? r.int(0, 2) : kind;
      let done = false;
      if (want === 2 && k >= 3) {
        for (let attempt = 0; attempt < 300 && !done; attempt++) {
          const [u, v, w] = [r.int(0, n - 1), r.int(0, n - 1), r.int(0, n - 1)];
          if (find(u) === find(v) || find(v) === find(w) || find(u) === find(w)) continue;
          rep[0] = [u, v]; rep[1] = [v, w]; rep[2] = [w, u];
          done = true;
        }
      }
      if (!done && want >= 1 && k >= 2 && n >= 3) {
        const [a, b] = known[r.int(0, m - 1)];
        let u = -1;
        for (let attempt = 0; attempt < 300; attempt++) {
          const c = r.int(0, n - 1);
          if (c === a || c === b) continue;
          u = c;
          if (find(c) !== find(a)) break;
        }
        if (u >= 0) {
          rep[0] = [a, u]; rep[1] = [u, b];
          done = true;
        }
      }
      if (!done) {
        const [a, b] = known[r.int(0, m - 1)];
        for (const [x, y] of known) {
          if (done) break;
          if (x === b && y !== a) { rep[0] = [a, y]; done = true; }
          else if (y === b && x !== a) { rep[0] = [a, x]; done = true; }
          else if (x === a && y !== b) { rep[0] = [b, y]; done = true; }
          else if (y === a && x !== b) { rep[0] = [b, x]; done = true; }
        }
      }
      if (!done) throw new Error('could not build a clash');
    }
    reports.push(rep);
  }
  return lit(n, known, reports, limit);
}
/** build() can fail (a clash that is not one after all, too many names): try again with fresh numbers. */
function make(...args) {
  for (let attempt = 0; attempt < 50; attempt++) {
    try {
      return build(...args);
    } catch (e) {
      if (attempt === 49) throw e;
    }
  }
  return null;
}

// Subtask 1: n, m <= 100, p <= 20, one wrong report.
const s1 = [
  lit(3, [[0, 1], [1, 2]], [[[0, 2]], [[1, 0]]], 1),                 // 0 and 2 are together
  lit(4, [[0, 1]], [[[2, 3], [3, 0]], [[0, 2], [2, 1]]], 1),         // through a person the list does not mention
  lit(5, [[0, 1]], [[[2, 3], [3, 4], [4, 2]], [[0, 2], [1, 3], [2, 3]]], 1),   // a triangle away from the list
  lit(4, [[0, 1], [2, 3]], [[[0, 2], [1, 3]], [[0, 2], [1, 2]]], 1), // the second report joins the two parts both ways
  make(100, 100, 20, 20, 1, 0, 1),
  make(100, 100, 20, 20, 1, 1, 1),
  make(100, 40, 20, 20, 1, 2, 1),
  make(100, 100, 20, 1, 1, 0, 1),
  make(100, 60, 20, 2, 1, 1, 1),
  make(100, 30, 20, 3, 1, 2, 1),
  make(60, 100, 20, 10, 1, 3, 1),
  make(100, 100, 2, 20, 1, 3, 1),
  make(30, 20, 15, 5, 1, 3, 1),
];

// Subtask 2: n, m <= 5000, p <= 200.
const s2 = [
  make(300, 250, 40, 6, 3, 3, 2),
  make(500, 300, 60, 5, 2, 1, 2),
  { params: [1, 5000, 5000, 200, 20, 3, 3], label: 'n = m = 5000，p = 200，三位有矛盾' },
  { params: [2, 5000, 5000, 200, 20, 1, 0], label: 'n = m = 5000，一位有矛盾，矛盾在名單的同一塊裡' },
  { params: [3, 5000, 2000, 200, 20, 2, 1], label: 'n = 5000，m = 2000，矛盾要繞過名單沒提到的人' },
  { params: [4, 5000, 1500, 200, 20, 3, 2], label: 'n = 5000，m = 1500，矛盾是三個人互相不同組' },
  { params: [5, 5000, 5000, 200, 1, 2, 0], label: 'k = 1' },
  { params: [6, 5000, 4000, 200, 2, 3, 1], label: 'k = 2' },
  { params: [7, 4000, 5000, 200, 20, 3, 3], label: 'n = 4000，m = 5000' },
];

// Subtask 3.
const s3 = [
  make(200, 150, 30, 4, 3, 3, 3),
  { params: [11, 20000, 20000, 10000, 20, 3, 3], label: 'n = m = 20000，p = 10000，k = 20，三位有矛盾' },
  { params: [12, 20000, 20000, 10000, 20, 1, 0], label: '一位有矛盾，矛盾在名單的同一塊裡' },
  { params: [13, 20000, 20000, 10000, 20, 2, 1], label: '兩位有矛盾，矛盾要繞過另一塊的人' },
  { params: [14, 20000, 8000, 10000, 20, 3, 2], label: 'm = 8000，矛盾是三個人互相不同組' },
  { params: [15, 20000, 4000, 10000, 20, 3, 3], label: 'm = 4000，名單很零散' },
  { params: [16, 20000, 20000, 10000, 1, 3, 0], label: 'k = 1' },
  { params: [17, 20000, 20000, 10000, 3, 3, 3], label: 'k = 3' },
  { params: [18, 20000, 1, 10000, 20, 3, 3], label: '名單只剩一對' },
  { params: [19, 6000, 20000, 10000, 20, 3, 3], label: 'n = 6000，每個人都被提到很多次' },
  { params: [20, 20000, 20000, 2, 20, 1, 3], label: '只有兩位調查員' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 20, tests: s2 }, { points: 60, tests: s3 }] };
