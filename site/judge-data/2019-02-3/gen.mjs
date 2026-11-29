import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20190213);

const ARGS = { f: 1, g: 2, h: 3 };

/**
 * The value of the expression and the largest absolute value met on the way.
 * With a slip, what a typical mistake would compute:
 *  reversed: the arguments are filled in from the last to the first (what "2 * eval() + eval()" can do)
 *  hplus: h is taken as 3x + 2y + z          gswap: g is taken as x + 2y - 7
 */
export function evaluate(tokens, slip = '') {
  let pos = 0, peak = 0;
  const go = () => {
    const t = tokens[pos++];
    let v;
    if (t === 'f') { const x = go(); v = 2 * x - 3; }
    else if (t === 'g') {
      let x = go(), y = go();
      if (slip === 'reversed') [x, y] = [y, x];
      v = slip === 'gswap' ? x + 2 * y - 7 : 2 * x + y - 7;
    } else if (t === 'h') {
      let x = go(), y = go(), z = go();
      if (slip === 'reversed') [x, z] = [z, x];
      v = slip === 'hplus' ? 3 * x + 2 * y + z : 3 * x - 2 * y + z;
    } else v = Number(t);
    peak = Math.max(peak, Math.abs(v));
    return v;
  };
  const value = go();
  if (pos !== tokens.length) throw new Error('tokens left over');
  return { value, peak };
}
/** sub: 1 (only f, digits), 2 (digits) or 3. Checks the promises of the statement. */
function lit(text, sub = 3) {
  const tokens = text.split(' ');
  if (tokens.length < 2 || tokens.length > 1000) throw new Error('bad length');
  for (const t of tokens) {
    if (t in ARGS) { if (sub === 1 && t !== 'f') throw new Error('subtask 1 only has f'); continue; }
    if (!/^-?[0-9]+$/.test(t) || String(Number(t)) !== t || Math.abs(Number(t)) > 1000) throw new Error(`bad token ${t}`);
    if (sub <= 2 && (Number(t) < 0 || Number(t) > 9)) throw new Error('subtasks 1 and 2 use 0..9');
  }
  if (evaluate(tokens).peak > 1000000000) throw new Error('a value above 10^9');
  return { input: `${text}\n` };
}
/** A random expression of about `size` tokens; `spine` per cent of the splits give nearly everything to one argument (deep expressions). */
function expr(size, lo, hi, names, spine) {
  if (size <= 1) return [String(r.int(lo, hi))];
  const name = names[r.int(0, names.length - 1)], k = ARGS[name];
  const share = Array(k).fill(1);
  let rest = size - 1 - k;
  if (rest < 0) return [String(r.int(lo, hi))];      // not enough room for this function's arguments
  if (rest > 0) {
    if (r.int(1, 100) <= spine) share[r.int(0, k - 1)] += rest;
    else for (; rest > 0; rest--) share[r.int(0, k - 1)]++;
  }
  return [name, ...share.flatMap((s) => expr(s, lo, hi, names, spine))];
}
/** A random expression that stays within 10^9 and on which every one of the listed mistakes gives another value. */
function telling(size, lo, hi, slips, sub, names = ['f', 'g', 'h'], spine = 20) {
  for (let tries = 0; tries < 200000; tries++) {
    const tokens = expr(size, lo, hi, names, spine);
    const right = evaluate(tokens);
    if (right.peak > 1000000000) continue;
    if (slips.every((slip) => evaluate(tokens, slip).value !== right.value)) return lit(tokens.join(' '), sub);
  }
  throw new Error(`no telling expression of size ${size}`);
}
const chain = (count, x) => `${'f '.repeat(count)}${x}`;
const ALL = ['reversed', 'hplus', 'gswap'];

// Subtask 1: only f, digits.
const s1 = [
  lit('f 0', 1),
  lit('f 9', 1),
  lit('f f f 2', 1),
  lit('f f 3', 1),                      // 3 stays 3
  lit(chain(999, 3), 1),                // the longest line
  lit(chain(27, 9), 1),                 // 3 + 6 * 2^27, about 8 * 10^8
  lit(chain(27, 0), 1),                 // 3 - 3 * 2^27
  lit(chain(10, 4), 1),
  lit(chain(5, 1), 1),
  lit(chain(17, 7), 1),
];

// Subtask 2: digits.
const s2 = [
  lit('g 1 2', 2),
  lit('h 1 2 3', 2),
  lit('g 3 5', 2),                      // 2x + y, not x + 2y
  lit('h 0 0 9', 2),
  lit('h f 5 g 3 4 3', 2),
  lit('g g g 1 2 3 4', 2),              // the first argument is nested
  lit('g 1 g 2 g 3 4', 2),              // the second argument is nested
  telling(6, 0, 9, ALL, 2),
  telling(12, 0, 9, ALL, 2),
  telling(40, 0, 9, ALL, 2),
  telling(150, 0, 9, ALL, 2),
  telling(400, 0, 9, ALL, 2),
  telling(1000, 0, 9, ALL, 2),
  telling(1000, 0, 9, ['reversed', 'gswap'], 2, ['f', 'g']),
  telling(999, 0, 9, ['reversed', 'hplus'], 2, ['h'], 5),
];

// Subtask 3.
const s3 = [
  lit('f -1000'),
  lit('g -5 -6'),
  lit('h -1000 1000 -1000'),            // -6000
  lit('h 1000 -1000 1000'),
  lit('f g -3 h 10 -20 30'),
  telling(8, -1000, 1000, ALL, 3),
  telling(30, -1000, 1000, ALL, 3),
  telling(100, -1000, 1000, ALL, 3),
  telling(300, -50, 50, ALL, 3),
  telling(1000, -1000, 1000, ALL, 3),
  telling(1000, -9, 9, ALL, 3),
  telling(1000, -1000, 1000, ALL, 3, ['f', 'g', 'h'], 60),
  telling(997, -100, 0, ALL, 3),
];

export default { subtasks: [{ points: 10, tests: s1 }, { points: 40, tests: s2 }, { points: 50, tests: s3 }] };
