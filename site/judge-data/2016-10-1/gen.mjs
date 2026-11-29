import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20161011);

/** Checks the promises of the statement. */
function lit(a, b, c) {
  if ([a, b, c].some((v) => !Number.isInteger(v) || v < 1 || v > 30000)) throw new Error('bad length');
  return { input: `${a} ${b} ${c}\n` };
}
/** The three numbers in a random order. */
function mixed(a, b, c) {
  const v = [a, b, c];
  for (let i = 2; i > 0; i--) { const j = r.int(0, i); [v[i], v[j]] = [v[j], v[i]]; }
  return lit(...v);
}

const tests = [
  lit(3, 4, 5), lit(5, 4, 3), lit(4, 5, 3),          // the longest side in every place
  lit(101, 100, 99),
  lit(10, 10, 100), lit(100, 10, 10), lit(10, 100, 10),
  lit(1, 2, 3), lit(3, 1, 2),                        // a + b = c: no triangle
  lit(1, 1, 1), lit(30000, 30000, 30000),
  lit(5, 13, 12), lit(4, 7, 5), lit(6, 6, 6),
  mixed(18000, 24000, 30000),                        // right, with the largest squares
  mixed(18000, 24000, 29999),                        // just acute
  mixed(18001, 24000, 30000),                        // acute by a little
  mixed(17999, 24000, 30000),                        // obtuse by a little
  mixed(20000, 21000, 29000),                        // right: 20-21-29
  mixed(20000, 21000, 29001),
  mixed(15000, 15000, 30000),                        // a + b = c with large numbers
  mixed(15000, 15001, 30000),                        // a very flat triangle: obtuse
  mixed(1, 30000, 30000),                            // acute
  mixed(1, 1, 2),
  mixed(1, 29999, 30000),                            // a + b = c again
  mixed(10000, 20000, 30000),
  mixed(5, 7, 12),
  mixed(12345, 6789, 19134),
  mixed(2, 2, 3),                                    // obtuse: 8 < 9
  mixed(2, 3, 4),
  mixed(7, 24, 25),
  mixed(9, 9, 2),
  mixed(120, 119, 169),                              // right
  mixed(29999, 30000, 2),
  mixed(r.int(1, 30000), r.int(1, 30000), r.int(1, 30000)),
  mixed(r.int(1, 30000), r.int(1, 30000), r.int(1, 30000)),
  mixed(r.int(1, 100), r.int(1, 100), r.int(1, 100)),
  mixed(r.int(1, 100), r.int(1, 100), r.int(1, 100)),
];

export default { subtasks: [{ points: 100, tests }] };
