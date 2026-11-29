import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20231012);

/** Checks the promises of the statement. */
function lit(grid) {
  const n = grid.length, m = grid[0].length;
  if (n < 1 || n > 20 || m < 1 || m > 40 || (n * m) % 2) throw new Error(`bad size ${n} x ${m}`);
  const seen = new Map();
  for (const row of grid) {
    if (row.length !== m) throw new Error('rows of different lengths');
    for (const v of row) {
      if (!Number.isInteger(v) || v < 0 || v > 1000) throw new Error(`bad value ${v}`);
      seen.set(v, (seen.get(v) ?? 0) + 1);
    }
  }
  for (const [v, c] of seen) if (c !== 2) throw new Error(`${v} appears ${c} times`);
  return { input: `${n} ${m}\n${grid.map((row) => row.join(' ')).join('\n')}\n` };
}
const row = (...a) => lit([a]);
const column = (...a) => lit(a.map((v) => [v]));

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** `count` different values; 0 is always one of them, because 0 is a card like any other. */
function values(count, max = 1000) {
  const pool = new Set([0]);
  while (pool.size < count) pool.add(r.int(1, max));
  return shuffle([...pool]);
}

/** Every pair dropped anywhere: very few can be taken. */
function scattered(n, m, max = 1000) {
  const vals = values((n * m) / 2, max);
  const cells = shuffle([...vals, ...vals]);
  return lit(Array.from({ length: n }, (_, i) => cells.slice(i * m, (i + 1) * m)));
}

/**
 * Built backwards from the last pair taken to the first: a new pair goes on two
 * empty cells of a row or column with nothing between them yet. Taking the pairs
 * in the opposite order clears them all, usually only after many rounds.
 * Cells that could not be paired this way get the leftover values at random.
 */
function layered(n, m, max = 1000) {
  const g = Array.from({ length: n }, () => Array(m).fill(-1));
  const vals = values((n * m) / 2, max);
  let used = 0;
  for (let t = 0; t < n * m * 40 && used < vals.length; t++) {
    const i = r.int(0, n - 1), j = r.int(0, m - 1);
    if (g[i][j] >= 0) continue;
    const cands = [];
    for (const [di, dj] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
      let a = i + di, b = j + dj;
      while (a >= 0 && a < n && b >= 0 && b < m && g[a][b] < 0) {
        cands.push([a, b]);
        a += di;
        b += dj;
      }
    }
    if (!cands.length) continue;
    const [a, b] = cands[r.int(0, cands.length - 1)];
    g[i][j] = g[a][b] = vals[used++];
  }
  const rest = shuffle(vals.slice(used).flatMap((v) => [v, v]));
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if (g[i][j] < 0) g[i][j] = rest.pop();
  return lit(g);
}

/** a b c ... c b a: only the innermost pair can go first. */
const nest = (vals) => [...vals, ...vals.slice().reverse()];
const distinct = (count, lo, hi) => {
  const pool = new Set();
  while (pool.size < count) pool.add(r.int(lo, hi));
  return [...pool];
};

/**
 * `pairs` pairs arranged like properly nested brackets, as pair numbers.
 * deep: how eagerly a new pair opens inside the current one. Everything can be
 * taken, but an outer pair only after everything inside it.
 */
function brackets(pairs, deep) {
  const seq = [], open = [];
  let next = 0;
  while (seq.length < 2 * pairs) {
    if (next < pairs && (open.length === 0 || r.next() < deep)) {
      open.push(next);
      seq.push(next++);
    } else seq.push(open.pop());
  }
  return seq;
}
const nested = (cells, deep, max = 1000) => {
  const vals = values(cells / 2, max);
  return brackets(cells / 2, deep).map((p) => vals[p]);
};

/**
 * Two nests with a 0 in the very middle of each. The two 0s can never meet, so
 * neither nest can be taken at all. Between the nests: `extra` pairs that can go.
 * A program that treats 0 as "no card" clears everything.
 */
function zeroTrap(k1, k2, extra) {
  const vals = distinct(k1 + k2 + extra, 1, 1000);
  const a = vals.slice(0, k1), b = vals.slice(k1, k1 + k2), rest = vals.slice(k1 + k2);
  return [...a, 0, ...a.slice().reverse(), ...brackets(extra, 0.6).map((p) => rest[p]), ...b, 0, ...b.slice().reverse()];
}

/** Every row is a nest arrangement of its own values (m even). */
function rowsOf(n, m, deep) {
  const vals = values((n * m) / 2);
  return Array.from({ length: n }, (_, i) => brackets(m / 2, deep).map((p) => vals[i * (m / 2) + p]));
}
const transpose = (g) => g[0].map((_, j) => g.map((row) => row[j]));

/**
 * Row 0: a nest with a 0 in the middle, which can never be taken. Row 1: the other
 * 0 at the left end and a nest that can be taken. Below: pairs of equal rows.
 */
function trapGrid(k, rowPairs) {
  const m = 2 * k + 1;
  const vals = distinct(2 * k + rowPairs * m, 1, 1000);
  const a = vals.slice(0, k), b = vals.slice(k, 2 * k);
  const grid = [[...a, 0, ...a.slice().reverse()], [0, ...b, ...b.slice().reverse()]];
  for (let p = 0; p < rowPairs; p++) {
    const line = vals.slice(2 * k + p * m, 2 * k + (p + 1) * m);
    grid.push(line, line.slice());
  }
  return grid;
}

// Subtask 1: one row.
const s1 = [
  row(7, 7),
  row(5, 0, 5, 0),                    // nothing can be taken: a 0 is a card and blocks like any other
  row(9, 0, 9, 4, 0, 4),              // the 0s keep both other pairs apart, and each other
  row(3, 0, 0, 3),
  row(4, 6, 6, 9, 9, 4),              // two pairs must go before the outer one
  row(1, 2, 3, 3, 2, 1, 4, 5, 4, 5),  // a nest that clears, then two pairs that block each other
  row(7, 0, 7, 3, 3, 0),              // the 3s go; the 7s stay behind the 0
  row(...nest(distinct(20, 0, 1000))),             // 20 levels deep: 20 rounds
  row(...nest(Array.from({ length: 20 }, (_, i) => 1000 - i))),   // the largest possible score in one row
  layered(1, 40),
  scattered(1, 40),
  row(...nested(40, 0.9)),
  row(...nested(40, 0.7)),
  row(...nested(38, 0.75)),
  row(...zeroTrap(9, 9, 1)),          // 40 cards, one pair can go
  row(...zeroTrap(5, 8, 6)),
  row(...zeroTrap(1, 1, 17)),
  row(...zeroTrap(2, 6, 0)),          // nothing can be taken
  row(...zeroTrap(3, 3, 13)),
  row(...zeroTrap(7, 2, 10)),
];

// Subtask 2.
const s2 = [
  column(4, 4),
  lit([[1, 2], [1, 2]]),              // both pairs are in columns
  lit([[1, 2], [2, 1]]),              // only on diagonals: nothing
  lit([[5, 0, 5, 7], [1, 7, 1, 0]]),  // the 0s and the 7s can never go, so nothing can
  lit([[2, 8, 8, 2], [5, 1, 1, 4], [5, 3, 3, 4]]),
  column(...nest(distinct(10, 0, 1000))),          // one column, 10 levels deep
  layered(20, 40),
  layered(20, 40),
  layered(19, 40),
  layered(20, 1),
  scattered(20, 40),
  lit(rowsOf(20, 40, 0.85)),            // every row a deep nest
  lit(transpose(rowsOf(40, 20, 0.85))), // every column a deep nest
  lit(rowsOf(7, 30, 0.9)),
  lit(trapGrid(19, 9)),                 // 20 x 39
  lit(trapGrid(6, 2)),
  lit(transpose(trapGrid(9, 3))),       // the same idea in columns: 19 x 8
  lit(transpose(trapGrid(4, 1))),
  lit(trapGrid(3, 1)),
  lit(transpose(trapGrid(6, 0))),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
