import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261130);
const lit = (scores) => ({ input: `${scores.length}\n${scores.join(' ')}\n` });
const random = (n, lo, hi) => lit(Array.from({ length: n }, () => r.int(lo, hi)));

const tests = [
  lit([60]),                     // exactly 60 passes
  lit([59]),                     // one point short
  lit([0, 0, 0]),                // nobody passes and the highest score is 0
  lit([100, 100]),
  lit([59, 60, 61]),
  lit([7, 100, 60, 59, 100, 0]),
  lit([30, 20, 10]),             // the highest score comes first
  lit([10, 20, 30]),             // the highest score comes last
  random(100, 0, 100),
  random(100, 40, 70),
  random(100, 0, 59),            // nobody passes
  random(57, 60, 100),           // everybody passes
];

export default { subtasks: [{ points: 100, tests }] };
