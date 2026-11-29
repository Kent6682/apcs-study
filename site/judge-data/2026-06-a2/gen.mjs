import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20260612);

const fits = (H, W, [h, w]) => H % h === 0 && W % w === 0;

/** Each option is [h, w, C, M, S]. The statement promises that at least one fits. */
function test(H, W, options) {
  if (!options.some((o) => fits(H, W, o))) throw new Error(`no option fits ${H}x${W}`);
  for (const [h, w, C, M, S] of options) {
    if (h < 1 || h > 100 || w < 1 || w > 100 || C < 1 || C > 1000 || M < 1 || M > 100 || S < 1 || S > C) throw new Error('option out of range');
  }
  return { input: `${H} ${W}\n${options.length}\n${options.map((o) => o.join(' ')).join('\n')}\n` };
}

const divisors = (x) => Array.from({ length: Math.min(x, 100) }, (_, i) => i + 1).filter((d) => x % d === 0);
const pickFrom = (a) => a[r.int(0, a.length - 1)];

/** Random option; with chance `good` its size divides the floor. */
function option(H, W, good) {
  const h = r.next() < good ? pickFrom(divisors(H)) : r.int(1, 100);
  const w = r.next() < good ? pickFrom(divisors(W)) : r.int(1, 100);
  const C = r.int(1, 1000);
  return [h, w, C, r.int(1, 100), r.int(1, C)];
}

function random(H, W, n, good) {
  const options = Array.from({ length: n }, () => option(H, W, good));
  if (!options.some((o) => fits(H, W, o))) options[r.int(0, n - 1)] = option(H, W, 1);
  return test(H, W, options);
}

// Subtask 1: N = 3.
const s1 = [
  test(12, 12, [[5, 5, 1, 1, 1], [7, 3, 1, 1, 1], [6, 4, 9, 1, 1]]),       // only the last one fits, though it costs the most per tile
  test(12, 12, [[6, 5, 1, 1, 1], [5, 6, 1, 1, 1], [12, 12, 500, 1, 1]]),   // one side dividing is not enough
  test(10, 10, [[5, 5, 30, 4, 7], [2, 2, 5, 25, 5], [1, 1, 1, 100, 1]]),   // minimum purchase equals what is needed
  test(8, 8, [[4, 4, 100, 100, 100], [8, 8, 401, 1, 1], [2, 2, 26, 1, 1]]), // spares resold at full price: 400 beats 401 and 416
  test(9, 6, [[3, 3, 10, 50, 1], [9, 6, 61, 1, 1], [1, 1, 2, 1, 1]]),      // forced to overbuy: 500 - 44 = 456
  test(1, 1, [[1, 1, 7, 100, 3], [1, 1, 400, 1, 1], [2, 1, 1, 1, 1]]),     // 700 - 99 * 3 = 403 against 400
  test(1000, 1000, [[1, 1, 1000, 1, 1], [1, 2, 1000, 1, 1], [3, 1, 1, 1, 1]]), // large numbers: 500000 tiles
  random(60, 84, 3, 0.7),
  random(96, 100, 3, 0.7),
];

// Subtask 2.
const s2 = [
  test(1000, 1000, [[1, 1, 1000, 100, 1000]]),          // the largest possible answer
  test(7, 13, [[7, 13, 999, 100, 1], [1, 13, 150, 7, 1], [7, 1, 80, 13, 80], [1, 1, 12, 91, 12]]),
  random(720, 840, 100, 0.6),
  random(1000, 1000, 100, 0.5),
  random(997, 991, 100, 0.9),                           // prime sides: only 1 divides them (within 100)
  random(64, 81, 100, 0.3),
  random(360, 360, 50, 1),
  random(100, 1, 100, 0.8),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
