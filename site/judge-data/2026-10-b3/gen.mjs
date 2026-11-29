import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261013);

const dayScore = ([w, run, b], [X, Y, Z]) => Math.floor(w / 10) * X + Math.floor(run / 10) * Y + Math.floor(b / 10) * Z;

/** Same rules as the reference solution. Returns null when a promise of the statement is broken. */
function totals(points, [A, B, S], days) {
  const n = days.length, k = days[0].length;
  const score = days.map((player) => player.map((d) => dayScore(d, points)));
  const total = Array(n).fill(0);
  for (let d = 0; d < k; d++) {
    const today = score.map((p) => p[d]);
    if (new Set(today).size !== n) return null;            // two players tie on a day
    for (let i = 0; i < n; i++) {
      total[i] += today[i];
      if (d > 0 && today[i] > score[i][d - 1]) total[i] += S;
    }
    total[today.indexOf(Math.max(...today))] += A;
    total[today.indexOf(Math.min(...today))] -= B;
  }
  return new Set(total).size === n ? total : null;         // two players tie overall
}

function test(points, bonus, days) {
  if (!totals(points, bonus, days)) throw new Error('daily scores or totals are not distinct');
  return { input: `${days.length} ${days[0].length}\n${points.join(' ')} ${bonus.join(' ')}\n${days.map((p) => p.map((d) => d.join(' ')).join(' ')).join('\n')}\n` };
}

/** Draws minutes at random, redrawing a player's day until nobody shares a daily score. */
function random(n, k, points, bonus, maxMinutes = 120) {
  for (let attempt = 0; attempt < 5000; attempt++) {
    const days = Array.from({ length: n }, () => []);
    let stuck = false;
    for (let d = 0; d < k && !stuck; d++) {
      const used = new Set();
      for (let i = 0; i < n; i++) {
        let triple, tries = 0;
        do {
          triple = [r.int(0, maxMinutes), r.int(0, maxMinutes), r.int(0, maxMinutes)];
          tries++;
        } while (used.has(dayScore(triple, points)) && tries < 500);
        if (used.has(dayScore(triple, points))) stuck = true;
        used.add(dayScore(triple, points));
        days[i].push(triple);
      }
    }
    if (!stuck && totals(points, bonus, days)) return test(points, bonus, days);
  }
  throw new Error(`could not build a test for n=${n} k=${k}`);
}

// Subtask 1: two players.
const s1 = [
  test([1, 1, 1], [1, 1, 1], [[[10, 0, 0]], [[0, 0, 0]]]),                    // one day: no "improved" bonus
  test([2, 3, 4], [5, 5, 5], [[[19, 29, 39], [20, 30, 40]], [[9, 9, 9], [100, 0, 0]]]),   // 19 minutes counts once, not twice
  test([1, 1, 1], [10, 10, 1], [[[50, 0, 0], [0, 0, 0]], [[0, 0, 0], [10, 0, 0]]]),       // bonuses decide the winner
  test([5, 5, 5], [1, 10, 1], [[[9, 9, 9], [9, 9, 9], [9, 9, 10]], [[10, 0, 0], [20, 0, 0], [0, 0, 0]]]),
  test([10, 10, 10], [10, 10, 10], [[[120, 120, 120]], [[120, 120, 119]]]),
  random(2, 5, [3, 4, 5], [6, 2, 1]),
  random(2, 20, [1, 2, 3], [10, 10, 10]),
  random(2, 20, [10, 10, 10], [1, 1, 1]),
  random(2, 20, [1, 1, 1], [3, 7, 2], 40),      // small scores: bonuses matter most
  random(2, 1, [7, 8, 9], [10, 1, 10]),
];

// Subtask 2.
const s2 = [
  test([1, 2, 3], [4, 4, 4], [[[10, 0, 0], [0, 0, 20]], [[0, 10, 0], [0, 20, 0]], [[0, 0, 10], [10, 0, 0]]]),   // order reverses on day 2
  random(3, 3, [3, 2, 4], [6, 3, 5]),
  random(5, 7, [2, 5, 3], [4, 2, 3]),
  random(20, 20, [3, 4, 5], [6, 2, 1]),
  random(20, 20, [10, 10, 10], [10, 10, 10]),
  random(20, 20, [1, 1, 1], [10, 10, 10]),      // only 37 possible daily scores for 20 players
  random(20, 20, [7, 9, 10], [1, 1, 1]),
  random(20, 1, [4, 6, 8], [9, 9, 9]),
  random(12, 20, [1, 2, 3], [10, 1, 10], 60),
  random(20, 2, [5, 3, 1], [2, 8, 10]),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
