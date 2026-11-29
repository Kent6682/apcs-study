import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20260111);

/** How many candies are left over after sharing (before the "more than half" rule). */
function leftOver(m, packs) {
  const rest = packs.reduce((a, b) => a + b, 0) - Math.max(...packs);
  return rest % m;
}

const fmt = (m, packs) => ({ input: `${packs.length} ${m}\n${packs.join(' ')}\n` });

/** half: 'low' keeps the leftover at most half of m, 'high' forces it above half. */
function test(m, packs, half) {
  const over = leftOver(m, packs) * 2 > m;
  if (half === 'low' && over) throw new Error(`leftover is above half: m=${m} packs=${packs}`);
  if (half === 'high' && !over) throw new Error(`leftover is not above half: m=${m} packs=${packs}`);
  return fmt(m, packs);
}

function random(n, m, max, half) {
  for (let tries = 0; tries < 100000; tries++) {
    const packs = Array.from({ length: n }, () => r.int(1, max));
    if (leftOver(m, packs) * 2 > m === (half === 'high')) return fmt(m, packs);
  }
  throw new Error(`no test found: n=${n} m=${m} ${half}`);
}

// Subtask 1: the leftover is at most half of the number of students.
const s1 = [
  test(1, [7], 'low'),                       // one pack: the teacher keeps it and nothing is shared
  test(1, [3, 9, 4], 'low'),                 // one student gets everything else
  test(3, [5, 5, 5, 5], 'low'),              // all packs equal: only one is kept
  test(3, [1, 1, 1, 1], 'low'),              // 3 candies for 3 students
  test(4, [10, 2, 2, 2, 4], 'low'),          // 10 left to share, 2 each, 2 left: exactly half
  test(6, [100, 100, 100, 100, 100, 100, 4], 'low'),   // 504 to share: no remainder
  random(10, 7, 20, 'low'),
  random(100, 100, 100, 'low'),
  random(100, 37, 100, 'low'),
  random(50, 2, 9, 'low'),
];

// Subtask 2.
const s2 = [
  test(5, [10, 3, 3, 3, 3, 2], 'high'),      // 14 for 5: 4 left, 1 more needed
  test(3, [9, 1, 1, 3], 'high'),             // 5 for 3: 2 left, above 1.5
  test(5, [8, 1, 1, 1, 1, 1], 'low'),        // 5 for 5: nothing left
  test(5, [20, 2, 2, 2, 2, 1], 'high'),      // 9 for 5: 4 left
  test(7, [50, 1, 1, 1, 1, 1, 1, 1], 'low'), // the big pack is kept, 7 students share 7
  test(4, [5, 1, 1, 1, 1], 'low'),           // 4 for 4
  test(7, [9, 1, 1, 1, 1, 1, 1, 4], 'low'),  // 10 for 7: 3 left, below 3.5
  test(7, [9, 1, 1, 1, 1, 1, 1, 5], 'high'), // 11 for 7: 4 left, above 3.5
  random(100, 99, 100, 'high'),
  random(100, 51, 100, 'high'),
  random(100, 100, 3, 'high'),
  random(60, 9, 100, 'high'),
  random(100, 64, 100, 'low'),
  random(3, 3, 100, 'high'),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
