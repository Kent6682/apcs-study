import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261207);
const lit = (s) => ({ input: `${s}\n` });
const ABC = 'abcdefghijklmnopqrstuvwxyz';
/** Runs of random letters (never the same letter twice in a row) with lengths in [lo, hi], cut to n letters. */
function runs(n, lo, hi, letters = ABC) {
  let s = '';
  let last = '';
  while (s.length < n) {
    let c;
    do c = letters[r.int(0, letters.length - 1)]; while (c === last);
    s += c.repeat(r.int(lo, hi));
    last = c;
  }
  return lit(s.slice(0, n));
}

const tests = [
  lit('a'),
  lit('aa'),
  lit('ab'),
  lit('abbb'),                                   // the last run is the long one
  lit('aaab'),                                   // the last run has length 1
  lit('z'.repeat(10)),                           // exactly two digits
  lit('q'.repeat(1000)),                         // one run of 1000
  lit('ab'.repeat(500)),                         // 1000 runs of 1
  lit('a'.repeat(9) + 'b' + 'c'.repeat(10) + 'd' + 'e'.repeat(100)),
  lit('xyzzy' + 'y'.repeat(20)),
  runs(1000, 1, 3),
  runs(1000, 1, 15),
  runs(1000, 8, 12),                             // run lengths around 10
  runs(1000, 50, 150),
  runs(999, 1, 2, 'ab'),
  runs(777, 1, 40, 'mn'),
];

export default { subtasks: [{ points: 100, tests }] };
