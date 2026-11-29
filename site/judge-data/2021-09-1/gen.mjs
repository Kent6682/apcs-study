import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20210911);

/** couplets: pairs of lines of seven 0/1. Checks the promises of the statement. */
function lit(couplets) {
  if (couplets.length < 1 || couplets.length > 30) throw new Error('bad n');
  for (const pair of couplets) {
    if (pair.length !== 2) throw new Error('a couplet has two lines');
    for (const line of pair) if (line.length !== 7 || line.some((v) => v !== 0 && v !== 1)) throw new Error(`bad line ${line}`);
  }
  return { input: `${couplets.length}\n${couplets.flat().map((l) => l.join(' ')).join('\n')}\n` };
}
const bit = () => r.int(0, 1);

/** Which rules a couplet breaks, as a string of A, B, C. */
function broken([p, q]) {
  let out = '';
  if (!(p[1] !== p[3] && p[1] === p[5] && q[1] !== q[3] && q[1] === q[5])) out += 'A';
  if (!(p[6] === 1 && q[6] === 0)) out += 'B';
  if (!(p[1] !== q[1] && p[3] !== q[3] && p[5] !== q[5])) out += 'C';
  return out;
}
/** A random couplet that breaks exactly the rules named in `breaks`. */
function couplet(breaks) {
  for (;;) {
    const pair = [Array.from({ length: 7 }, bit), Array.from({ length: 7 }, bit)];
    if (broken(pair) === breaks) return pair;
  }
}
const KINDS = ['', 'A', 'B', 'C', 'AB', 'AC', 'BC', 'ABC'];
const mix = (n) => lit(Array.from({ length: n }, () => couplet(KINDS[r.int(0, 7)])));
const random = (n) => lit(Array.from({ length: n }, () => [Array.from({ length: 7 }, bit), Array.from({ length: 7 }, bit)]));

// Subtask 1: one couplet. Every combination of broken rules, some of them twice.
const s1 = [
  ...KINDS.map((k) => lit([couplet(k)])),
  ...KINDS.map((k) => lit([couplet(k)])),
  lit([[[0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0]]]),
  lit([[[1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1]]]),
];

// Subtask 2.
const s2 = [
  lit(KINDS.map((k) => couplet(k))),          // one of each, in order
  lit(Array.from({ length: 30 }, () => couplet(''))),      // all fine: thirty times None
  lit(Array.from({ length: 30 }, () => couplet('ABC'))),
  lit(Array.from({ length: 30 }, () => couplet('A'))),
  lit(Array.from({ length: 30 }, () => couplet('B'))),
  lit(Array.from({ length: 30 }, () => couplet('C'))),
  lit(Array.from({ length: 30 }, () => couplet('AC'))),
  mix(30),
  mix(30),
  mix(30),
  mix(30),
  mix(29),
  mix(2),
  random(30),
  random(30),
  random(17),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
