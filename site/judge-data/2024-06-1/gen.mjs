import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20240611);
const lit = (h) => ({ input: `${h.length}\n${h.join(' ')}\n` });
const random = (n, lo, hi) => lit(Array.from({ length: n }, () => r.int(lo, hi)));

/** Falling runs of the given lengths, each starting higher than the previous run ended. */
function runs(lengths) {
  const h = [];
  for (const len of lengths) {
    let top = r.int(len + 1, 1000);
    for (let i = 0; i < len; i++) {
      h.push(top);
      top -= r.int(1, Math.max(1, Math.floor(top / (len - i + 1))));
      if (top < 1) top = 1;
    }
  }
  return lit(h);
}

// Subtask 1: five buildings.
const s1 = [
  lit([5, 4, 3, 2, 1]),      // all the way down
  lit([1, 2, 3, 4, 5]),      // never down
  lit([7, 7, 7, 7, 7]),      // equal heights do not count
  lit([9, 7, 8, 4, 1]),
  lit([3, 2, 1, 5, 4]),      // the longest run comes first
  lit([4, 3, 3, 2, 1]),      // broken by two equal heights
  lit([1, 1000, 999, 1, 1]),
  lit([10, 9, 10, 9, 8]),    // the last run is the longest: it must be counted too
  random(5, 1, 10),
  random(5, 1, 1000),
];

// Subtask 2.
const s2 = [
  lit(Array.from({ length: 100 }, (_, i) => 1000 - i)),      // one run of 100
  lit(Array.from({ length: 100 }, (_, i) => i + 1)),
  lit(Array(100).fill(500)),
  lit(Array.from({ length: 100 }, (_, i) => (i % 2 ? 1 : 2))),   // up and down: 2
  runs([3, 10, 7, 30, 50]),                                   // the longest run is at the very end
  runs([40, 5, 5, 5, 45]),
  runs([20, 20, 20, 20, 20]),
  random(100, 1, 1000),
  random(100, 1, 5),
  random(100, 1, 2),
  random(37, 1, 1000),
  random(6, 1, 3),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
