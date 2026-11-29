import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20241011);

/**
 * levels: the water level after each pour (whole centimetres, rising until the cup is full).
 * extra: volume added on top of the pour that fills the cup, which just spills.
 * The statement promises that every level is a whole number; building the
 * pours from the levels keeps that promise.
 */
function cup(w1, w2, h1, h2, levels, extra = 0) {
  const lower = w1 * w1 * h1, full = lower + w2 * w2 * h2;
  const volumeAt = (lv) => (lv <= h1 ? w1 * w1 * lv : lower + w2 * w2 * (lv - h1));
  const pours = [];
  let prev = 0;
  for (const lv of levels) {
    if (lv > h1 + h2 || lv < prev) throw new Error(`bad level ${lv}`);
    let v = volumeAt(lv) - volumeAt(prev);
    if (lv === h1 + h2) v += extra;          // the cup is full: anything more spills
    if (v <= 0) v = r.int(1, 500);           // already full: this pour changes nothing
    if (v > 1000000) throw new Error('pour too large');
    pours.push(v);
    prev = lv;
  }
  if (pours.length < 1 || pours.length > 10) throw new Error('bad number of pours');
  if (full <= 0) throw new Error('bad cup');
  return { input: `${pours.length}\n${w1} ${w2} ${h1} ${h2}\n${pours.join(' ')}\n` };
}

/** n rising whole-number levels, the last ones possibly at the top. */
function randomLevels(n, top, reachTop) {
  const set = new Set();
  while (set.size < Math.min(n, top)) set.add(r.int(1, top));
  const levels = [...set].sort((a, b) => a - b);
  if (reachTop) levels[levels.length - 1] = top;
  while (levels.length < n) levels.push(top);   // extra pours into a full cup
  return levels;
}

const dims = () => [r.int(1, 50), r.int(1, 50), r.int(1, 50), r.int(1, 50)];

// Subtask 1: one pour.
const s1 = [
  cup(3, 5, 4, 6, [2]),                 // stays in the lower part
  cup(3, 5, 4, 6, [4]),                 // exactly fills the lower part
  cup(3, 5, 4, 6, [7]),                 // reaches the upper part
  cup(3, 5, 4, 6, [10]),                // exactly full
  cup(3, 5, 4, 6, [10], 999),           // overflows
  cup(50, 50, 50, 50, [100], 1000),     // the largest cup
  cup(1, 1, 1, 1, [2], 7),
  cup(50, 1, 2, 50, [30]),              // wide bottom, narrow top
  cup(1, 50, 50, 2, [51]),              // narrow bottom, wide top
  ...Array.from({ length: 4 }, () => {
    const [w1, w2, h1, h2] = dims();
    return cup(w1, w2, h1, h2, [r.int(1, h1 + h2)]);
  }),
];

// Subtask 2.
const s2 = [
  cup(2, 4, 5, 3, [2, 6, 8], 32),                         // the biggest rise crosses the two parts
  cup(5, 10, 12, 8, [13, 19]),
  cup(4, 2, 3, 20, [1, 2, 3, 23]),                        // narrow top: a small pour raises the level a lot
  cup(10, 10, 5, 5, [10, 10, 10], 5),                     // full after the first pour
  cup(7, 3, 6, 6, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),       // one centimetre each time
  cup(6, 9, 10, 10, [10, 11, 20, 20]),
  ...Array.from({ length: 4 }, () => {
    const [w1, w2, h1, h2] = dims();
    return cup(w1, w2, h1, h2, randomLevels(10, h1 + h2, true), r.int(0, 2000));
  }),
  ...Array.from({ length: 3 }, () => {
    const [w1, w2, h1, h2] = dims();
    return cup(w1, w2, h1, h2, randomLevels(r.int(2, 10), h1 + h2, false));
  }),
  cup(50, 50, 50, 50, randomLevels(10, 100, true), 100000),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
