import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20160311);

/** Checks the promises of the statement. */
function lit(scores) {
  if (scores.length < 1 || scores.length > 20 || scores.some((v) => !Number.isInteger(v) || v < 0 || v > 100)) throw new Error('bad scores');
  return { input: `${scores.length}\n${scores.join(' ')}\n` };
}
const arr = (n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));

const tests = [
  lit([0, 11, 22, 33, 55, 66, 77, 99, 88, 44]),
  lit([13]),                            // worst case
  lit([73, 65]),                        // best case
  lit([60]),                            // 60 passes
  lit([59]),
  lit([59, 60]),
  lit([60, 59]),
  lit([0]),
  lit([100]),
  lit([100, 0]),
  lit([60, 60, 60]),                    // equal scores
  lit([59, 59, 59, 59]),
  lit([61, 59, 60, 58]),
  lit([100, 100, 0, 0]),
  lit(arr(20, 0, 100)),
  lit(arr(20, 0, 100)),
  lit(arr(20, 50, 70)),                 // close to the pass mark
  lit(arr(20, 55, 64)),
  lit(arr(20, 60, 100)),                // all pass
  lit(arr(20, 0, 59)),                  // all fail
  lit(arr(19, 58, 61)),
  lit(arr(7, 0, 100)),
  lit(arr(2, 0, 100)),
  lit([9, 100, 10, 8, 99]),             // one, two and three digits: sorting as text goes wrong
  lit([5, 40, 100, 6]),                 // all fail but 100: as text "100" < "40"
  lit(Array.from({ length: 20 }, (_, i) => 100 - i * 5)),     // falling
  lit(Array.from({ length: 20 }, (_, i) => i * 5)),           // rising already
  lit(Array(20).fill(60)),
  lit(Array(20).fill(59)),
  lit([60, 0, 100, 59]),
  lit([0, 0, 0]),                       // the highest failed score is 0: not the same as "nobody failed"
  lit([0, 75, 0, 60]),
  lit([0, 100, 99, 61]),
  lit([60, 0, 0]),
];

export default { subtasks: [{ points: 100, tests }] };
