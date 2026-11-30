import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261214);
const lit = (S, a) => ({ input: `${a.length} ${S}\n${a.join(' ')}\n` });
const values = (n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));
/** S is the sum of a random non-empty choice, so at least one way exists. */
function reachable(a) {
  let s = 0;
  let any = false;
  a.forEach((v) => { if (r.int(0, 1) === 1) { s += v; any = true; } });
  return any ? s : a[0];
}

const small = values(10, 1, 10);
const big = values(20, 1000000000 - 1000, 1000000000);
const mid = values(20, 1, 1000);
const tiny = values(19, 1, 50);

// Subtask 1: n <= 10.
const s1 = [
  lit(5, [5]),
  lit(4, [5]),                                    // no way: the answer is 0
  lit(6, [1, 2, 3, 4]),
  lit(5, [5, 5, 5]),
  lit(10, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
  lit(55, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),       // only all of them
  lit(reachable(small), small),
  lit(2000000000, [1000000000, 1000000000]),
  lit(5000000000, Array(10).fill(1000000000)),    // choose 5 of 10 equal numbers: 252 ways
];

// Subtask 2: n <= 20.
const s2 = [
  lit(10, Array(20).fill(1)),                     // choose 10 of 20 ones: 184756 ways
  lit(20, Array(20).fill(1)),                     // all of them: 1 way
  lit(10000000000, Array(20).fill(1000000000)),   // ten 10^9: 184756 ways, sums past int
  lit(reachable(big), big),
  lit(reachable(mid), mid),
  lit(500, values(20, 1, 100)),
  lit(1, values(20, 2, 1000)),                    // every number is at least 2: no way
  lit(20000000000, Array(20).fill(1000000000)),   // the largest S: all twenty
  lit(105, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
  lit(reachable(tiny), tiny),
];

export default { subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
