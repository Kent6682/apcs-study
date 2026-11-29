import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20161014);

const HITS = { '1B': 1, '2B': 2, '3B': 3, HR: 4 };
const OUTS = ['FO', 'GO', 'SO'];

/** rows: for each of the nine players the list of results. sub: 1 (only HR and SO), 2 (hits only 1B, b = 3), 3 (b = 3) or 4. */
function lit(rows, b, sub = 4) {
  if (rows.length !== 9 || rows.some((row) => row.length < 1 || row.length > 5)) throw new Error('bad rows');
  const all = rows.flat();
  if (all.some((v) => !(v in HITS) && !OUTS.includes(v))) throw new Error('bad result');
  // in batting order nobody may have batted more often than somebody before, nor two times more than somebody after
  for (let i = 1; i < 9; i++) if (rows[i].length > rows[i - 1].length || rows[0].length - rows[i].length > 1) throw new Error('not in batting order');
  const outs = all.filter((v) => OUTS.includes(v)).length;
  if (b < 1 || b > 27 || outs < b) throw new Error('not enough outs');
  if (sub === 1 && all.some((v) => v !== 'HR' && v !== 'SO')) throw new Error('subtask 1: only HR and SO');
  if (sub === 2 && all.some((v) => v in HITS && v !== '1B')) throw new Error('subtask 2: only 1B');
  if ((sub === 2 || sub === 3) && b !== 3) throw new Error('b must be 3');
  return { input: `${rows.map((row) => [row.length, ...row].join(' ')).join('\n')}\n${b}\n` };
}
/**
 * The score at the b-th out. The answer, or what a typical mistake would print:
 *  noClear: the bases are never cleared         byPlayer: player 1 bats all his turns, then player 2, ...
 *  twice: the runners are moved starting from first base, so a runner can be moved again
 *  third: only a runner from third base scores on any hit (the others move one base)
 */
function score(rows, b, slip = '') {
  const order = [];
  if (slip === 'byPlayer') for (const row of rows) order.push(...row);
  else for (let round = 0; round < 5; round++) for (const row of rows) if (round < row.length) order.push(row[round]);
  let base = [false, false, false, false], runs = 0, outs = 0;
  for (const res of order) {
    if (OUTS.includes(res)) {
      outs++;
      if (outs === b) return runs;
      if (outs % 3 === 0 && slip !== 'noClear') base = [false, false, false, false];
      continue;
    }
    const k = HITS[res];
    if (slip === 'third') {
      if (base[3]) runs++;
      base = [false, false, base[1], base[2]];
      if (k === 4) runs++; else base[Math.min(k, 3)] = true;      // rough on purpose
      continue;
    }
    const places = slip === 'twice' ? [1, 2, 3] : [3, 2, 1];
    for (const p of places) {
      if (!base[p]) continue;
      base[p] = false;
      if (p + k >= 4) runs++; else base[p + k] = true;
    }
    if (k === 4) runs++; else base[k] = true;
  }
  return runs;
}
/** `turns` results in batting order, each an out with a chance of outPct per cent, the hits drawn from `hits`. */
function game(turns, outPct, hits) {
  const rows = Array.from({ length: 9 }, () => []);
  for (let t = 0; t < turns; t++) rows[t % 9].push(r.int(1, 100) <= outPct ? OUTS[r.int(0, 2)] : hits[r.int(0, hits.length - 1)]);
  return rows;
}
/** A random game on which every one of the listed mistakes prints something else than the answer. b: a number, or 0 for a random out. */
function telling(turns, outPct, hits, b, slips, sub = 4) {
  for (let tries = 0; tries < 200000; tries++) {
    const rows = game(turns, outPct, hits);
    if (sub === 1) for (const row of rows) for (let i = 0; i < row.length; i++) if (OUTS.includes(row[i])) row[i] = 'SO';
    const outs = rows.flat().filter((v) => OUTS.includes(v)).length;
    const at = b || r.int(1, Math.min(27, outs));
    if (outs < at || at < 1) continue;
    const right = score(rows, at);
    if (slips.every((slip) => score(rows, at, slip) !== right)) return lit(rows, at, sub);
  }
  throw new Error(`no telling game for ${turns} ${slips}`);
}
const ALLHITS = ['1B', '2B', '3B', 'HR'];
const SAMPLE = [['1B', '1B', 'FO', 'GO', '1B'], ['1B', '2B', 'FO', 'FO', 'SO'], ['SO', 'HR', 'SO', '1B'], ['FO', 'FO', 'FO', 'HR'], ['1B', '1B', '1B', '1B'],
  ['GO', 'GO', '3B', 'GO'], ['1B', 'GO', 'GO', 'SO'], ['SO', 'GO', '2B', '2B'], ['3B', 'GO', 'GO', 'FO']];

// Subtask 1: only HR and SO (a home run always scores exactly one: nobody is ever on base).
const s1 = [
  lit(Array(9).fill(['SO']), 9, 1),                       // 0
  lit(Array(9).fill(['HR', 'SO']), 1, 1),                 // nine home runs before the first out
  lit(Array(9).fill(['SO', 'HR']), 9, 1),                 // the home runs come after the ninth out
  telling(45, 60, ['HR'], 27, ['byPlayer'], 1),
  telling(45, 40, ['HR'], 0, ['byPlayer'], 1),
  telling(30, 50, ['HR'], 0, ['byPlayer'], 1),
  telling(20, 30, ['HR'], 0, ['byPlayer'], 1),
  telling(38, 70, ['HR'], 0, ['byPlayer'], 1),
];

// Subtask 2: the only hit is 1B and b = 3.
const s2 = [
  lit(Array(9).fill(['1B', 'SO']), 3, 2),                 // nine singles, then three outs: 6 runs
  lit(Array(9).fill(['GO']), 3, 2),
  telling(20, 35, ['1B'], 3, ['byPlayer', 'twice'], 2),
  telling(30, 25, ['1B'], 3, ['byPlayer', 'twice'], 2),
  telling(45, 15, ['1B'], 3, ['byPlayer', 'twice'], 2),
  telling(12, 30, ['1B'], 3, ['byPlayer', 'twice'], 2),
  telling(40, 20, ['1B'], 3, ['byPlayer'], 2),
];

// Subtask 3: b = 3.
const s3 = [
  lit(SAMPLE, 3, 3),
  telling(20, 30, ALLHITS, 3, ['byPlayer', 'twice', 'third'], 3),
  telling(30, 25, ALLHITS, 3, ['byPlayer', 'twice', 'third'], 3),
  telling(45, 15, ALLHITS, 3, ['byPlayer', 'twice', 'third'], 3),
  telling(15, 30, ['1B', '2B'], 3, ['byPlayer', 'twice', 'third'], 3),
  telling(25, 20, ['1B', '2B', '3B'], 3, ['byPlayer', 'twice'], 3),
  telling(40, 12, ALLHITS, 3, ['byPlayer', 'twice', 'third'], 3),
];

// Subtask 4.
const s4 = [
  lit(SAMPLE, 6),
  lit(SAMPLE, 1),
  telling(45, 60, ALLHITS, 27, ['noClear', 'byPlayer', 'twice', 'third']),
  telling(45, 50, ALLHITS, 0, ['noClear', 'byPlayer', 'twice', 'third']),
  telling(45, 40, ALLHITS, 0, ['noClear', 'byPlayer', 'twice', 'third']),
  telling(38, 45, ALLHITS, 0, ['noClear', 'byPlayer', 'twice', 'third']),
  telling(30, 40, ['1B'], 0, ['noClear', 'byPlayer', 'twice']),
  telling(27, 50, ['1B', '2B'], 0, ['noClear', 'byPlayer', 'twice']),
  telling(45, 62, ['1B', '3B'], 0, ['noClear', 'byPlayer', 'twice']),
  telling(20, 45, ALLHITS, 0, ['noClear', 'byPlayer', 'twice', 'third']),
  telling(45, 65, ALLHITS, 26, ['noClear', 'byPlayer', 'twice']),
  telling(9, 50, ALLHITS, 0, ['twice']),
  telling(45, 35, ALLHITS, 12, ['noClear', 'byPlayer', 'twice', 'third']),
  telling(41, 55, ALLHITS, 0, ['noClear', 'byPlayer', 'twice', 'third']),
];

export default {
  subtasks: [{ points: 20, tests: s1 }, { points: 20, tests: s2 }, { points: 20, tests: s3 }, { points: 40, tests: s4 }],
};
