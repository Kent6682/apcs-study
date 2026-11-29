import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20191013);

/** sub: 1 (n <= 1000, S(i) = i), 2 (n <= 1000) or 3. Checks the promises of the statement. */
function lit(P, L, R, S, sub = 2) {
  const n = S.length;
  if (n < 2 || n > 1000) throw new Error('bad n');
  if (P < 0 || P >= n || L < 1 || R < 1 || L > n / 2 || R > n / 2) throw new Error(`bad P, L or R: ${P} ${L} ${R} for n = ${n}`);
  if (S[0] !== 0 || S[P] !== P) throw new Error('the start and the goal must not send you away');
  if (S.some((v) => !Number.isInteger(v) || Math.abs(v) > 100000000)) throw new Error('bad S');
  if (sub === 1 && S.some((v, i) => v !== i)) throw new Error('subtask 1 has S(i) = i');
  return { input: `${n} ${P} ${L} ${R}\n${S.join(' ')}\n` };
}
/**
 * The fewest moves, or -1. The answer, or what a typical mistake would print:
 *  chain: is sent on again and again until a cell that keeps you (never arriving: the move is lost)
 *  stay: a cell that sends you outside is taken as a cell that keeps you
 *  swap: L steps to the right and R steps to the left
 *  greedy: walks to the right whenever that is possible, otherwise to the left; counts the moves
 */
function solve(P, L, R, S, slip = '') {
  const n = S.length;
  const land = (to) => {
    if (to < 0 || to >= n) return -1;
    let v = S[to];
    if (v < 0 || v >= n) return slip === 'stay' ? to : -1;
    if (slip === 'chain') {
      for (let hops = 0; S[v] !== v; hops++) {
        v = S[v];
        if (v < 0 || v >= n || hops > n) return -1;
      }
    }
    return v;
  };
  const left = slip === 'swap' ? R : L, right = slip === 'swap' ? L : R;
  if (slip === 'greedy') {
    const seen = new Set([0]);
    for (let at = 0, moves = 0; ; moves++) {
      if (at === P) return moves;
      let next = land(at + right);
      if (next === -1 || seen.has(next)) next = land(at - left);
      if (next === -1 || seen.has(next)) return -1;
      seen.add(next);
      at = next;
    }
  }
  const dist = Array(n).fill(-1);
  dist[0] = 0;
  for (const queue = [0]; queue.length > 0;) {
    const at = queue.shift();
    for (const to of [at - left, at + right]) {
      const v = land(to);
      if (v !== -1 && dist[v] === -1) { dist[v] = dist[at] + 1; queue.push(v); }
    }
  }
  return dist[P];
}
/** Cells that keep you, except that `far` per cent send you to a random cell and `out` per cent outside. */
function cells(n, P, far, out) {
  return Array.from({ length: n }, (_, i) => {
    if (i === 0 || i === P) return i;
    const roll = r.int(1, 100);
    if (roll <= far) return r.int(0, n - 1);
    if (roll <= far + out) return r.int(0, 1) === 1 ? -r.int(1, 100000000) : r.int(n, 100000000);
    return i;
  });
}
/** A random row on which the goal can be reached and every one of the listed mistakes prints something else. */
function telling(n, maxStep, far, out, slips, sub = 2) {
  for (let tries = 0; tries < 200000; tries++) {
    const P = r.int(1, n - 1), L = r.int(1, maxStep), R = r.int(1, maxStep);
    const S = cells(n, P, far, out);
    const right = solve(P, L, R, S);
    if (right > 2 && slips.every((slip) => solve(P, L, R, S, slip) !== right)) return lit(P, L, R, S, sub);
  }
  throw new Error(`no telling row for ${n} ${slips}`);
}
const plain = (n) => Array.from({ length: n }, (_, i) => i);
const ALL = ['chain', 'stay', 'swap', 'greedy'];

// Subtask 1: n <= 1000 and no cell sends you anywhere.
const s1 = [
  lit(0, 1, 1, plain(2), 1),                    // already there: 0
  lit(1, 1, 1, plain(2), 1),
  lit(5, 1, 2, plain(6), 1),                    // 2 + 2 - 1 + 2
  lit(3, 2, 2, plain(8), 1),                    // only even cells can be reached: -1
  lit(1, 2, 3, plain(7), 1),                    // 3 - 2
  lit(4, 3, 5, plain(10), 1),                   // 5 + 5 - 3 - 3
  lit(999, 1, 1, plain(1000), 1),               // 999 steps to the right
  lit(999, 500, 500, plain(1000), 1),           // -1
  lit(1, 499, 500, plain(1000), 1),             // one right, one left
  lit(997, 3, 7, plain(1000), 1),
  lit(500, 250, 251, plain(1000), 1),
  lit(1, 7, 6, plain(1000), 1),                 // six steps to the right and five to the left
  lit(123, 30, 42, plain(1000), 1),             // both steps are multiples of 6, 123 is not: -1
  telling(1000, 60, 0, 0, ['swap', 'greedy'], 1),
  telling(1000, 9, 0, 0, ['swap', 'greedy'], 1),
  telling(999, 400, 0, 0, ['swap', 'greedy'], 1),
];

// Subtask 2: n <= 1000.
const s2 = [
  lit(7, 1, 3, [0, 1, 2, 5, 4, 5, 6, 7]),
  lit(4, 2, 2, [0, 1, 9, 3, 4]),                // the only move leads outside: -1
  lit(5, 1, 2, [0, 1, 4, 3, 0, 5]),             // sent to 4; 4 would send on to 0, but that must not happen
  lit(3, 1, 1, [0, 3, 2, 3]),                   // one move
  lit(5, 2, 3, [0, 1, 2, -4, 4, 5, 100000000, 7]),
  telling(12, 4, 40, 10, ALL),
  telling(30, 6, 40, 15, ALL),
  telling(100, 20, 30, 10, ALL),
  telling(1000, 50, 30, 10, ALL),
  telling(1000, 500, 50, 5, ALL),
  telling(1000, 8, 20, 20, ALL),
  telling(1000, 100, 70, 3, ALL),
  telling(997, 30, 10, 30, ALL),
];

// Subtask 3.
const s3 = [
  { params: [1, 1000000, -2, 1, 1, 0, 0], label: 'n = 10^6，沒有傳送，一步一格走到最右邊' },
  { params: [2, 1000000, -1, 499999, 500000, 0, 0], label: 'n = 10^6，沒有傳送，一步半個表格' },
  { params: [3, 1000000, 777777, 6, 10, 0, 0], label: 'n = 10^6，沒有傳送，到不了' },
  { params: [4, 1000000, -1, 37, 1000, 1, 30], label: 'n = 10^6，三成的格子會傳送' },
  { params: [5, 1000000, -1, 3, 5, 1, 60], label: 'n = 10^6，六成的格子會傳送' },
  { params: [6, 1000000, -2, 1, 2, 2, 45], label: 'n = 10^6，常常被往回傳' },
  { params: [7, 1000000, 1, 2, 1, 3, 40], label: 'n = 10^6，常常被往前傳' },
  { params: [8, 1000000, -2, 3, 4, 4, 0], label: 'n = 10^6，幾乎每一格都會傳送' },
  { params: [9, 1000000, -1, 250000, 333333, 1, 20], label: 'n = 10^6，步伐很大' },
  { params: [10, 999999, -2, 2, 3, 1, 5], label: 'n = 999999，少數格子會傳送' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 30, tests: s2 }, { points: 50, tests: s3 }] };
