import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20250113);

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** A test whose distances come from the given points (so an answer certainly exists). */
function fromPoints(points) {
  const p = [...new Set(points)].sort((a, b) => a - b);
  if (p[0] !== 0 || p.length !== points.length || p[p.length - 1] > 100) throw new Error(`bad points ${points}`);
  const d = [];
  for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) d.push(p[j] - p[i]);
  return { input: `${p.length}\n${shuffle(d).join(' ')}\n` };
}

/** n distinct points from 0 to at most `span`, always including 0. */
function random(n, span) {
  const s = new Set([0]);
  while (s.size < n) s.add(r.int(1, span));
  return fromPoints([...s]);
}

const step = (n, gap) => Array.from({ length: n }, (_, i) => i * gap);

// Subtask 1: n <= 6.
const s1 = [
  fromPoints([0]),
  fromPoints([0, 100]),
  fromPoints([0, 3, 7]),
  fromPoints([0, 5, 10]),                 // symmetric: one answer only
  fromPoints([0, 1, 4, 6]),               // every distance from 1 to 6 once
  fromPoints([0, 1, 2, 3, 4, 5]),
  random(6, 100),
  random(6, 12),
  random(5, 100),
  random(6, 30),
  random(4, 9),
  fromPoints([0, 20, 40, 60, 80, 100]),
];

// Subtask 2.
const s2 = [
  fromPoints([0, 1, 4, 10, 12, 17]),      // a perfect ruler: all 15 distances differ
  random(10, 100),
  random(15, 100),
  random(20, 100),
  random(25, 100),
  random(25, 100),
  random(25, 40),                         // crowded: many equal distances
  random(25, 26),                         // only two gaps among 0..26
  fromPoints(step(25, 4)),                // evenly spaced
  fromPoints(step(25, 1)),
  fromPoints([...step(13, 2), ...step(12, 2).map((v) => v + 51)]),   // two even groups
  fromPoints([...step(12, 1), ...step(13, 1).map((v) => v + 88)]),   // two tight groups at the ends
  random(24, 60),
  random(18, 19),
];

export default { subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
