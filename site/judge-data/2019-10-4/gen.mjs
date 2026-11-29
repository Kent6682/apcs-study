import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20191014);

/** rows: a list of rows of 0 and 1. small: m, n <= 5. Checks the promises of the statement. */
function lit(rows, small = false) {
  const m = rows.length, n = rows[0].length, cap = small ? 5 : 25;
  if (m < 1 || m > cap || n < 1 || n > cap) throw new Error('bad size');
  if (rows.some((row) => row.length !== n || row.some((v) => v !== 0 && v !== 1))) throw new Error('bad cell');
  return { input: `${m} ${n}\n${rows.map((row) => row.join(' ')).join('\n')}\n` };
}
/**
 * The fewest flips. The answer, or what a typical mistake would print:
 *  ones: a line is always turned into zeros           whole: counts the whole row or column of the
 *  greedy: always takes the cheapest line (top,              first rectangle, not only what is left
 *          bottom, left, right when equal)             rows: only rows are taken away (or only columns)
 */
export function solve(rows, slip = '') {
  const m = rows.length, n = rows[0].length;
  const line = (t, b, l, rr, side) => {
    let ones = 0, len = 0;
    if (side < 2) {
      const i = side === 0 ? t : b;
      const from = slip === 'whole' ? 0 : l, to = slip === 'whole' ? n - 1 : rr;
      for (let j = from; j <= to; j++) { ones += rows[i][j]; len++; }
    } else {
      const j = side === 2 ? l : rr;
      const from = slip === 'whole' ? 0 : t, to = slip === 'whole' ? m - 1 : b;
      for (let i = from; i <= to; i++) { ones += rows[i][j]; len++; }
    }
    return slip === 'ones' ? ones : Math.min(ones, len - ones);
  };
  if (slip === 'greedy') {
    let t = 0, b = m - 1, l = 0, rr = n - 1, total = 0;
    while (t <= b && l <= rr) {
      let best = 0;
      for (let side = 1; side < 4; side++) if (line(t, b, l, rr, side) < line(t, b, l, rr, best)) best = side;
      total += line(t, b, l, rr, best);
      if (best === 0) t++; else if (best === 1) b--; else if (best === 2) l++; else rr--;
    }
    return total;
  }
  if (slip === 'rows') {
    let byRows = 0, byCols = 0;
    for (let i = 0; i < m; i++) byRows += line(i, i, 0, n - 1, 0);
    for (let j = 0; j < n; j++) byCols += line(0, m - 1, j, j, 2);
    return Math.min(byRows, byCols);
  }
  const memo = new Map();
  const go = (t, b, l, rr) => {
    if (t > b || l > rr) return 0;
    const key = ((t * 25 + b) * 25 + l) * 25 + rr;
    if (memo.has(key)) return memo.get(key);
    const best = Math.min(
      line(t, b, l, rr, 0) + go(t + 1, b, l, rr), line(t, b, l, rr, 1) + go(t, b - 1, l, rr),
      line(t, b, l, rr, 2) + go(t, b, l + 1, rr), line(t, b, l, rr, 3) + go(t, b, l, rr - 1));
    memo.set(key, best);
    return best;
  };
  return go(0, m - 1, 0, n - 1);
}
/** Every cell is 1 with a chance of `ones` per cent. */
const noise = (m, n, ones) => Array.from({ length: m }, () => Array.from({ length: n }, () => (r.int(1, 100) <= ones ? 1 : 0)));
/** Rings of 0 and 1 around the middle, then `flips` cells are changed. */
function rings(m, n, flips) {
  const g = Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => Math.min(i, j, m - 1 - i, n - 1 - j) % 2));
  for (let k = 0; k < flips; k++) { const i = r.int(0, m - 1), j = r.int(0, n - 1); g[i][j] = 1 - g[i][j]; }
  return g;
}
/** Stripes (rows or columns) of 0 and 1 of random thickness, then `flips` cells are changed. */
function stripes(m, n, across, flips) {
  const len = across ? m : n, colour = [];
  for (let v = r.int(0, 1); colour.length < len; v = 1 - v) for (let k = r.int(1, 3); k > 0 && colour.length < len; k--) colour.push(v);
  const g = Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => colour[across ? i : j]));
  for (let k = 0; k < flips; k++) { const i = r.int(0, m - 1), j = r.int(0, n - 1); g[i][j] = 1 - g[i][j]; }
  return g;
}
/** A board made by `make` on which every one of the listed mistakes prints something else than the answer. */
function telling(make, slips, small = false) {
  for (let tries = 0; tries < 3000; tries++) {
    const g = make();
    const right = solve(g);
    if (slips.every((slip) => solve(g, slip) !== right)) return lit(g, small);
  }
  throw new Error(`no telling board for ${slips}`);
}
const ALL = ['ones', 'whole', 'greedy', 'rows'];
const S = (rows) => lit(rows, true);

// Subtask 1: m, n <= 5.
const s1 = [
  S([[0]]),
  S([[1]]),
  S([[1, 0, 1, 1, 0]]),                       // one row: cell by cell from the sides, nothing to flip
  S([[0], [1], [1], [0]]),                    // one column
  S([[0, 1], [1, 0]]),                        // 1
  S([[1, 1], [1, 1]]),                        // all ones: 0
  S([[1, 1, 1], [1, 0, 1], [1, 1, 1]]),       // a ring: 0
  S([[0, 1, 0], [1, 0, 1], [0, 1, 0]]),
  S(noise(5, 5, 100)),
  telling(() => noise(4, 4, 50), ALL, true),
  telling(() => noise(5, 5, 50), ALL, true),
  telling(() => noise(4, 5, 35), ALL, true),
  telling(() => noise(5, 3, 65), ALL, true),
  telling(() => noise(3, 5, 50), ALL, true),
  telling(() => noise(5, 4, 50), ALL, true),
  telling(() => rings(5, 4, 4), ['ones', 'whole', 'rows'], true),
  telling(() => stripes(5, 5, true, 4), ['ones', 'whole', 'greedy'], true),
  telling(() => stripes(5, 5, false, 4), ['ones', 'whole', 'greedy'], true),
];

// Subtask 2.
const s2 = [
  lit(noise(25, 25, 0)),
  lit(rings(25, 25, 0)),                      // 0: peel ring after ring
  lit(noise(1, 25, 50)),
  lit(noise(25, 1, 50)),
  telling(() => noise(25, 25, 50), ALL),
  telling(() => noise(25, 25, 50), ALL),
  telling(() => noise(25, 23, 30), ALL),
  telling(() => noise(22, 25, 70), ALL),
  telling(() => noise(24, 25, 10), ALL),
  telling(() => noise(25, 25, 90), ALL),
  telling(() => rings(25, 25, 30), ALL),
  telling(() => rings(25, 21, 100), ALL),
  telling(() => rings(24, 25, 60), ALL),
  telling(() => stripes(23, 25, true, 40), ALL),
  telling(() => stripes(25, 25, false, 40), ALL),
  telling(() => stripes(25, 20, true, 150), ALL),
  telling(() => noise(25, 6, 50), ALL),
  telling(() => noise(7, 25, 50), ALL),
  telling(() => noise(13, 17, 45), ALL),
  telling(() => noise(2, 25, 50), ['ones', 'whole', 'greedy']),
];

export default { subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
