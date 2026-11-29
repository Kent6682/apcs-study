import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20251022);

const lit = (a, b) => ({ input: `${a.length} ${a[0].length}\n${a.map((row) => row.join(' ')).join('\n')}\n${b.map((row) => row.join(' ')).join('\n')}\n` });
const photo = (R, C, maxv) => Array.from({ length: R }, () => Array.from({ length: C }, () => r.int(0, maxv)));
/** Clockwise quarter turn. */
const turn = (p) => Array.from({ length: p[0].length }, (_, c) => Array.from({ length: p.length }, (_, k) => p[p.length - 1 - k][c]));
const noisy = (p, chance, maxv) => p.map((row) => row.map((v) => (r.next() < chance ? r.int(0, maxv) : v)));

function turned(R, C, maxv, turns, chance) {
  const a = photo(R, C, maxv);
  let b = a;
  for (let i = 0; i < turns; i++) b = turn(b);
  return lit(a, noisy(b, chance, maxv));
}

// Subtask 1: one row. Only 0 and 180 degrees can be compared (unless C = 1).
const s1 = [
  lit([[7]], [[7]]),                                  // 1 x 1
  lit([[7]], [[8]]),
  lit([[1, 2, 3]], [[1, 2, 3]]),
  lit([[1, 2, 3]], [[3, 2, 1]]),                      // reversed: 100% after 180 degrees
  lit([[1, 2, 3]], [[1, 9, 9]]),                      // 1 of 3: 33%
  lit([[1, 2, 3, 4, 5, 6, 7]], [[1, 2, 3, 4, 9, 9, 9]]),   // 4 of 7: 57%
  lit([[5, 5, 5, 5, 5, 5]], [[5, 5, 5, 5, 5, 0]]),    // 5 of 6: 83%
  turned(1, 200, 255, 2, 0.1),
  turned(1, 200, 255, 0, 0.5),
  turned(1, 200, 1, 2, 0.3),
  lit(photo(1, 200, 3), photo(1, 200, 3)),            // unrelated photos, few values
  turned(1, 199, 255, 2, 0.02),
  turned(1, 3, 9, 2, 0),
];

// Subtask 2.
const s2 = [
  lit([[1, 2], [3, 4]], [[3, 1], [4, 2]]),            // one quarter turn
  lit([[1, 2], [3, 4]], [[2, 4], [1, 3]]),            // three quarter turns
  lit([[1, 2, 3], [4, 5, 6]], [[6, 5, 4], [3, 2, 1]]),   // not square: 180 degrees only
  lit([[1], [2], [3]], [[3], [2], [9]]),              // one column
  turned(7, 7, 9, 1, 0.1),
  turned(7, 7, 9, 3, 0.1),
  turned(6, 9, 9, 2, 0.2),
  { params: [1, 200, 200, 255, 1, 50], label: '200 × 200，B 是 A 順時針轉一次，少數格子不同' },
  { params: [2, 200, 200, 255, 3, 300], label: '200 × 200，B 是 A 順時針轉三次，三成格子不同' },
  { params: [3, 200, 200, 255, 2, 10], label: '200 × 200，B 是 A 轉 180 度' },
  { params: [4, 200, 200, 255, 0, 500], label: '200 × 200，B 和 A 同方向，一半格子不同' },
  { params: [5, 200, 199, 255, 2, 100], label: '200 × 199，不是正方形' },
  { params: [6, 199, 200, 3, 1, 100], label: '199 × 200，數值只有 0 到 3' },
  { params: [7, 200, 200, 1, 4, 0], label: '200 × 200，兩張無關的照片，數值只有 0 和 1' },
  { params: [8, 200, 200, 255, 4, 0], label: '200 × 200，兩張無關的照片' },
  { params: [9, 200, 1, 255, 2, 200], label: '200 × 1' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
