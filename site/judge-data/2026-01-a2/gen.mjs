import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20260112);

/** Same rules as the reference solution. Returns false if the effect ever goes below 0. */
function valid(acts) {
  let tired = 0, gain = 0;
  for (const a of acts) {
    if (a === 1) { tired += 25; gain += 10; }
    else if (a === 2) { tired += 10; gain += 20; }
    else if (a === 3) { tired += 5; gain += 15; }
    else if (a === 4) { tired += 4; gain += 20; }
    else if (a === 5) { tired -= 10; gain -= 15; }
    else if (a === 6) { tired -= 35; gain = 0; }
    else { tired = 0; gain = Math.floor((gain * 9) / 10); }
    if (gain < 0) return false;
    if (tired < 0) tired = 0;
    if (tired > 100) { tired = 0; gain = 0; }
  }
  return true;
}

function test(acts) {
  if (!valid(acts)) throw new Error(`effect goes negative: ${acts}`);
  return { input: `${acts.length}\n${acts.join(' ')}\n` };
}

/** Random activities from `pool`; one that would make the effect negative is replaced by a study activity. */
function random(n, pool) {
  const acts = [];
  for (let i = 0; i < n; i++) {
    let a = pool[r.int(0, pool.length - 1)];
    if (!valid([...acts, a])) a = r.int(1, 4);
    acts.push(a);
  }
  return test(acts);
}

const rep = (a, times) => Array(times).fill(a);

// Subtask 1: study activities only.
const s1 = [
  test([3]),
  test(rep(1, 4)),                           // tiredness exactly 100: no rest
  test(rep(1, 5)),                           // 125: rest, everything back to 0
  test([...rep(1, 5), 2]),                   // goes on after the rest
  test(rep(4, 25)),                          // 4 * 25 = 100 exactly
  test(rep(4, 26)),                          // 104: rest on the last activity
  test([...rep(2, 10), 3]),                  // 100, then 105
  random(100, [1, 2, 3, 4]),
  random(100, [3, 4]),
  random(100, [1]),
  random(37, [2, 4]),
];

// Subtask 2.
const s2 = [
  test([2, 5]),                              // 20 - 15 = 5
  test([4, 4, 5, 5, 3]),                     // tiredness would be negative twice
  test([2, 3, 7]),                           // 35 * 0.9 = 31.5 -> 31
  test([4, 7, 7, 7]),                        // 20 -> 18 -> 16 -> 14
  test([1, 1, 1, 6, 1, 1]),                  // 75 - 35 = 40, then 90: no rest
  test([1, 1, 1, 1, 7, 1]),                  // activity 7 clears the tiredness in time
  test([6]),                                 // rest activity first: nothing to lose
  // If tiredness were allowed below 0, these would not reach the rest that really happens.
  test([6, 1, 1, 1, 1, 1, 4]),               // 0 after the 6, then 125: rest
  test([4, 4, 5, 6, 1, 1, 1, 1, 1, 3]),      // clamped twice before the climb to 125
  test([3, 3, 3, 5, 5, 5, ...rep(2, 11), 4]),   // 15 - 30 is clamped to 0; eleven 2s then reach 110
  test([...rep(2, 9), 6, 2, 2, 2, 2, 2]),    // 90 - 35 = 55, then up to 105: rest
  random(100, [1, 2, 3, 4, 5, 6, 7]),
  random(100, [1, 2, 3, 4, 7]),
  random(100, [2, 4, 5]),
  random(100, [1, 1, 1, 6]),
  random(100, [1, 1, 6, 5, 2, 2]),
  random(100, [1, 6, 6, 1, 4]),
  random(100, [4, 4, 4, 7, 5]),
  random(99, [1, 2, 3, 4, 5, 6, 7]),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
