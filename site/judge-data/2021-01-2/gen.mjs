import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20210112);

/** limit 1: n = 1 and k = 1; limit 2: n = 1. Checks the promises of the statement. */
function lit(q, plans, limit = 3) {
  const n = q.length, m = q[0].length, k = plans.length;
  if (n < 1 || n > 50 || m < 1 || m > 50 || k < 1 || k > 50) throw new Error('bad n, m or k');
  if (limit <= 2 && n !== 1) throw new Error('n must be 1 here');
  if (limit === 1 && k !== 1) throw new Error('k must be 1 here');
  for (const row of q) if (row.length !== m || row.some((v) => !Number.isInteger(v) || v < 0 || v > 1000)) throw new Error('bad traffic');
  for (const p of plans) if (p.length !== n || p.some((c) => !Number.isInteger(c) || c < 0 || c >= m)) throw new Error(`bad plan ${p}`);
  return { input: `${n} ${m} ${k}\n${q.map((row) => row.join(' ')).join('\n')}\n${plans.map((p) => p.join(' ')).join('\n')}\n` };
}
const traffic = (n, m, lo, hi) => Array.from({ length: n }, () => Array.from({ length: m }, () => r.int(lo, hi)));
/** citiesUsed: the plans only use the first few cities, so that servers share a city often. */
const plans = (n, k, citiesUsed) => Array.from({ length: k }, () => Array.from({ length: n }, () => r.int(0, citiesUsed - 1)));

// Subtask 1: one server, one plan.
const s1 = [
  lit([[7]], [[0]], 1),                              // one city: 7
  lit([[100, 1000, 20]], [[1]], 1),
  lit([[1000, 0, 1000]], [[1]], 1),                  // exactly 1000 to another city: 3 each
  lit([[0, 0, 0]], [[2]], 1),
  lit([[5, 6, 7, 8]], [[0]], 1),
  lit([[5, 6, 7, 8]], [[3]], 1),
  lit(traffic(1, 50, 0, 1000), [[0]], 1),
  lit(traffic(1, 50, 0, 1000), [[49]], 1),
  lit(traffic(1, 50, 900, 1000), [[25]], 1),
  lit(traffic(1, 13, 0, 5), [[6]], 1),
];

// Subtask 2: one server.
const s2 = [
  lit([[100, 900]], [[0], [1]], 2),                  // put it where most of its traffic goes
  lit([[500, 500]], [[1], [0]], 2),                  // the same either way
  lit([[1, 2, 3]], [[0], [1], [2], [2], [1]], 2),
  lit(traffic(1, 50, 0, 1000), plans(1, 50, 50), 2),
  lit(traffic(1, 50, 0, 1000), Array.from({ length: 50 }, (_, c) => [c]), 2),      // every city once
  lit(traffic(1, 50, 0, 1000), Array.from({ length: 50 }, (_, c) => [49 - c]), 2),
  lit(traffic(1, 50, 990, 1000), plans(1, 50, 50), 2),
  lit(traffic(1, 2, 0, 1000), plans(1, 50, 2), 2),
  lit(traffic(1, 30, 0, 10), plans(1, 20, 30), 2),
];

// Subtask 3.
const s3 = [
  lit([[600], [600]], [[0, 0]]),                     // one city: 1200 at 1 each
  lit([[0, 600], [0, 600]], [[0, 0]]),               // together 1200 to the other city: 3000 + 400, not 3600
  lit([[0, 600], [0, 600]], [[0, 0], [1, 1], [0, 1]]),
  lit([[800, 600], [700, 100]], [[0, 1], [1, 0], [1, 1], [0, 0]]),
  lit([[0, 1000, 0], [0, 1, 0], [0, 0, 0]], [[0, 0, 0], [0, 2, 2], [2, 2, 0]]),   // 1001 to another city
  lit(traffic(50, 50, 0, 1000), plans(50, 50, 50)),
  lit(traffic(50, 50, 0, 1000), plans(50, 50, 3)),   // many servers in few cities: the sums pass 1000
  lit(traffic(50, 50, 0, 1000), plans(50, 50, 1)),   // every plan puts everything in city 0
  lit(traffic(50, 50, 0, 160), plans(50, 50, 4)),    // sums close to 1000
  lit(traffic(50, 50, 0, 40), plans(50, 50, 1)),     // sums close to 1000
  lit(traffic(50, 50, 1000, 1000), plans(50, 50, 2)),
  lit(traffic(50, 2, 0, 1000), plans(50, 50, 2)),
  lit(traffic(2, 50, 0, 1000), plans(2, 50, 50)),
  lit(traffic(50, 50, 0, 1000), plans(50, 1, 5)),
  lit(traffic(20, 7, 0, 200), plans(20, 30, 7)),
  lit(traffic(10, 10, 0, 300), plans(10, 50, 2)),
  lit(traffic(50, 50, 0, 1000), plans(50, 50, 10)),
];

export default { subtasks: [{ points: 20, tests: s1 }, { points: 30, tests: s2 }, { points: 50, tests: s3 }] };
