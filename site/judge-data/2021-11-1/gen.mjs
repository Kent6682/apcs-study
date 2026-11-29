import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20211111);

/** Checks the promises of the statement. */
function lit(h) {
  const n = h.length;
  if (n < 3 || n > 100) throw new Error(`bad n ${n}`);
  if (h.some((v) => !Number.isInteger(v) || v < 0 || v > 100)) throw new Error('bad height');
  for (let i = 0; i + 1 < n; i++) if (h[i] === 0 && h[i + 1] === 0) throw new Error('two broken boards side by side');
  return { input: `${n}\n${h.join(' ')}\n` };
}
/** broken: chance that a board is broken (never two in a row). Heights of whole boards in [lo, hi]. */
function random(n, broken, lo = 1, hi = 100) {
  const h = [];
  for (let i = 0; i < n; i++) h.push(i > 0 && h[i - 1] === 0 ? r.int(lo, hi) : r.next() < broken ? 0 : r.int(lo, hi));
  return lit(h);
}

// Subtask 1: three boards.
const s1 = [
  lit([5, 0, 3]),             // the right neighbour is lower
  lit([3, 0, 5]),             // the left neighbour is lower
  lit([4, 0, 4]),
  lit([0, 4, 2]),             // broken at the left end
  lit([2, 4, 0]),             // broken at the right end
  lit([0, 7, 0]),             // both ends
  lit([6, 6, 6]),             // nothing is broken
  lit([100, 0, 100]),
  lit([1, 0, 100]),
  lit([100, 0, 1]),
  lit([0, 1, 100]),
  lit([100, 1, 0]),
  random(3, 0.5),
  random(3, 0.5),
];

// Subtask 2.
const s2 = [
  lit(Array.from({ length: 100 }, (_, i) => (i % 2 ? r.int(1, 100) : 0))),     // every other board, both ends broken
  lit(Array.from({ length: 100 }, (_, i) => (i % 2 ? 0 : r.int(1, 100)))),     // every other board, both ends whole
  lit(Array.from({ length: 99 }, (_, i) => (i % 2 ? r.int(1, 100) : 0))),
  lit(Array(100).fill(50)),
  lit(Array.from({ length: 100 }, (_, i) => (i % 2 ? 100 : 0))),               // the most that can be added
  lit([0, ...Array(98).fill(9), 0]),
  lit(Array.from({ length: 100 }, (_, i) => (i % 3 === 1 ? 0 : i + 1))),       // rising: the left neighbour is always lower
  lit(Array.from({ length: 100 }, (_, i) => (i % 3 === 1 ? 0 : 100 - i))),     // falling: the right neighbour is always lower
  random(100, 0.3),
  random(100, 0.5),
  random(100, 0.1),
  random(100, 0.4, 1, 3),
  random(57, 0.4),
  random(4, 0.5),
  random(5, 0.6),
  random(100, 0.45, 90, 100),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
