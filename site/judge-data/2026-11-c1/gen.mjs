import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261131);

const fmt = (k, teams) => ({ input: `${teams.length} ${k}\n${teams.join(' ')}\n` });

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Random teams; every team from 1 to k appears at least once. */
function random(n, k) {
  const teams = Array.from({ length: n }, (_, i) => (i < k ? i + 1 : r.int(1, k)));
  return fmt(k, shuffle(teams));
}

/** Team sizes as given, each team standing together. */
const blocks = (...sizes) => fmt(sizes.length, sizes.flatMap((size, t) => Array(size).fill(t + 1)));

/** 1, 2, ..., k, 1, 2, ... around the circle. */
const cycle = (n, k) => fmt(k, Array.from({ length: n }, (_, i) => (i % k) + 1));

// Subtask 1: n < 1000.
const s1 = [
  fmt(1, [1]),
  fmt(2, [2, 1]),
  fmt(2, [1, 1, 1, 2]),                 // the only opponent is the last person
  fmt(3, [2, 1, 3, 1, 2, 3, 3, 1]),
  random(10, 3),
  random(50, 5),
  random(999, 2),
  random(999, 30),
  fmt(999, shuffle(Array.from({ length: 999 }, (_, i) => i + 1))),   // everyone alone
  blocks(200, 300, 100, 399),
  cycle(998, 2),
  blocks(998, 1),                       // one opponent at the far end
];

// Subtask 2: n up to 2000.
const s2 = [
  random(2000, 2),
  random(2000, 10),
  random(2000, 400),
  fmt(2000, shuffle(Array.from({ length: 2000 }, (_, i) => i + 1))),
  blocks(500, 500, 500, 500),
  blocks(1, 1999),                      // person 1 is alone against everyone
  blocks(1999, 1),
  cycle(2000, 3),
  cycle(1999, 2),
  fmt(1, Array(2000).fill(1)),          // a single team: no rounds at all
  blocks(1000, 999, 1),
];

export default { subtasks: [{ points: 40, tests: s1 }, { points: 60, tests: s2 }] };
