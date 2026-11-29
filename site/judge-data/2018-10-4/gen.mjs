import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20181014);

/** small: N <= 20. Checks the promises of the statement. */
function lit(m, s, x, small = false) {
  const n = x.length;
  if (m < 1 || m > 100000 || s < 1 || s > m || n < 1 || n > (small ? 20 : 100)) throw new Error('bad M, S or N');
  if (x.some((v) => !Number.isInteger(v) || v < 0) || x.reduce((a, b) => a + b, 0) > m) throw new Error('bad x');
  return { input: `${m} ${s} ${n}\n${x.join(' ')}\n` };
}
/**
 * The fewest lockers to ask back. The answer, or what a typical mistake would print:
 *  big: asks the largest borrowers first until there are enough     small: the smallest borrowers first
 *  noFree: forgets the lockers that are free already                again: a borrower can be asked several times
 *  near: the sum that is closest to what is missing, above or below
 */
function fewest(m, s, x, slip = '') {
  const lent = x.reduce((a, b) => a + b, 0);
  const need = slip === 'noFree' ? s : s - (m - lent);
  if (need <= 0) return 0;
  if (slip === 'big' || slip === 'small') {
    const order = [...x].sort((a, b) => (slip === 'big' ? b - a : a - b));
    let got = 0;
    for (const v of order) { if (got >= need) break; got += v; }
    return got;
  }
  const top = lent + (slip === 'again' ? need : 0);
  const can = new Uint8Array(top + 1);
  can[0] = 1;
  for (const v of x) {
    if (v === 0) continue;
    if (slip === 'again') { for (let t = v; t <= top; t++) if (can[t - v]) can[t] = 1; }
    else for (let t = lent; t >= v; t--) if (can[t - v]) can[t] = 1;
  }
  if (slip === 'near') {
    for (let d = 0; ; d++) {
      if (need - d >= 0 && can[need - d]) return need - d;
      if (need + d <= top && can[need + d]) return need + d;
    }
  }
  for (let t = need; t <= top; t++) if (can[t]) return t;
  return -1;
}
/**
 * n amounts between lo and hi, times `base` (a large base leaves gaps between the sums that can be made);
 * `free` lockers stay free; s is chosen so that about `part` per cent of the lent lockers are needed.
 */
function random(n, lo, hi, free, part, base) {
  const x = Array.from({ length: n }, () => base * r.int(lo, hi));
  const lent = x.reduce((a, b) => a + b, 0);
  const m = lent + free;
  const s = Math.max(1, Math.min(m, free + Math.floor((lent * part) / 100) + r.int(-2, 2)));
  return [m, s, x];
}
/** A random case on which every one of the listed mistakes prints something else than the answer. */
function telling(n, lo, hi, free, part, slips, small = false, base = 1) {
  const hits = Object.fromEntries(slips.map((slip) => [slip, 0]));
  for (let tries = 0; tries < 50000; tries++) {
    const [m, s, x] = random(n, lo, hi, free, part, base);
    if (m > 100000) continue;
    const right = fewest(m, s, x);
    const off = slips.filter((slip) => fewest(m, s, x, slip) !== right);
    for (const slip of off) hits[slip]++;
    if (off.length === slips.length) { if (process.env.GEN_DEBUG) console.error(`found ${n} ${lo} ${hi} ${free} ${part} ${base} after ${tries} tries`); return lit(m, s, x, small); }
  }
  throw new Error(`no telling case for ${n} ${lo} ${hi} ${free} ${part} ${base}: ${JSON.stringify(hits)}`);
}
const ALL = ['big', 'small', 'noFree', 'again', 'near'];
const FULL = ['big', 'small', 'again', 'near'];   // nothing is free: forgetting the free lockers changes nothing
const DENSE = ['big', 'small', 'noFree'];         // many small amounts: every sum can be made, so 'again' and 'near' cannot go wrong
const S = (m, s, x) => lit(m, s, x, true);

// Subtask 1: N <= 20.
const s1 = [
  S(20, 14, [1, 7, 2, 8, 2]),
  S(10, 3, [2, 4]),                          // enough free lockers already
  S(10, 4, [2, 4]),                          // exactly enough
  S(10, 5, [2, 4]),                          // one short: 2
  S(12, 9, [5, 5, 2]),
  S(5, 5, [5]),                              // everything back
  S(7, 7, [0, 3, 0, 4]),                     // people who borrowed nothing
  S(100000, 100000, [100000]),
  S(30, 11, [10, 6, 6, 8]),                  // 6 + 6 beats 10 + 6 and 8 + 6
  S(50, 10, [5, 5, 5]),                      // 35 lockers are free: nothing has to come back
  S(100, 1, [0, 0]),
  S(9, 4, [1, 2]),                           // 6 are free, 4 are needed
  S(20, 5, [3, 4, 2]),                       // 11 are free: nothing has to come back
  S(100000, 1, [1]),
  telling(5, 1, 9, 3, 50, ALL, true),
  telling(8, 1, 20, 5, 40, ALL, true),
  telling(5, 4, 9, 70, 50, ['big', 'again'], true, 100),
  telling(6, 4, 9, 70, 50, ['small', 'noFree', 'near'], true, 100),
  telling(7, 3, 9, 0, 60, FULL, true, 1000),
  telling(12, 5, 60, 0, 60, ['big', 'small'], true),
  telling(20, 1, 100, 30, 50, DENSE, true),
  telling(20, 1, 5, 600, 45, ['big', 'small', 'noFree', 'near'], true, 997),
];

// Subtask 2.
const s2 = [
  lit(100000, 100000, Array(100).fill(1000)),            // everything back
  lit(100000, 50001, Array(100).fill(1000)),             // 51 people
  lit(100000, 1, Array(100).fill(1000)),                 // one person
  lit(100000, 99999, [...Array(99).fill(1000), 999]),    // one locker is free; all but the 999
  lit(100000, 40000, Array(100).fill(500)),              // half of the lockers are free already
  lit(100000, 1, [7, 7, 7]),
  lit(100000, 99000, [500, 400]),                        // 99100 are free: nothing has to come back
  lit(100000, 59999, Array(100).fill(400)),              // one more free than needed
  lit(99999, 50000, Array.from({ length: 100 }, () => r.int(1, 400))),
  telling(8, 3, 9, 0, 55, ['big', 'again'], false, 100),
  telling(10, 5, 9, 0, 45, ['big', 'again'], false, 100),
  telling(7, 11, 19, 0, 60, ['small', 'again'], false, 50),
  telling(100, 1, 1000, 500, 50, DENSE),
  telling(100, 500, 1000, 0, 37, ['big', 'small']),
  telling(100, 1, 2000, 0, 80, ['big', 'small']),
  telling(100, 1, 50, 10, 50, DENSE),
  telling(40, 1, 3, 200, 33, ['big', 'noFree', 'near'], false, 331),
  telling(30, 1, 2, 500, 25, ['small', 'noFree', 'near'], false, 811),
  telling(30, 1, 6, 500, 50, ['big', 'noFree', 'near'], false, 512),
  telling(9, 7, 13, 700, 50, ['big', 'again'], false, 1000),
  telling(100, 1, 3, 20, 70, ['noFree']),
];

export default { subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
