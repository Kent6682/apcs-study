import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20260333);

/** How many valid teams there are (same rules as the reference solution). */
function count(m, rr, k, skill) {
  const total = m * rr;
  const used = new Set();
  const perClass = Array(m).fill(0);
  let found = 0;
  const dfs = (from, picked) => {
    if (picked === k) {
      found++;
      return;
    }
    for (let i = from; i <= total - (k - picked) + 1; i++) {
      const c = Math.floor((i - 1) / rr);
      if (used.has(skill[i - 1]) || perClass[c] >= 2) continue;
      used.add(skill[i - 1]);
      perClass[c]++;
      dfs(i + 1, picked + 1);
      perClass[c]--;
      used.delete(skill[i - 1]);
    }
  };
  dfs(1, 0);
  return found;
}

/** where: 'first', 'last', or a fraction between 0 and 1 of the way through the list. */
function test(n, m, rr, k, skill, where) {
  const c = count(m, rr, k, skill);
  if (c === 0) return null;
  const t = where === 'first' ? 1 : where === 'last' ? c : Math.max(1, Math.min(c, Math.round(c * where)));
  return { input: `${n} ${m} ${rr} ${k} ${t}\n${skill.join(' ')}\n` };
}

function random(n, m, rr, k, where) {
  for (let tries = 0; tries < 1000; tries++) {
    const skill = Array.from({ length: m * rr }, () => r.int(1, n));
    const made = test(n, m, rr, k, skill, where);
    if (made) return made;
  }
  throw new Error(`no valid team for n=${n} m=${m} r=${rr} k=${k}`);
}

// Subtask 1: one student per class, so the class limit never matters.
const s1 = [
  test(1, 1, 1, 1, [1], 'first'),
  test(3, 3, 1, 1, [2, 2, 3], 'last'),
  test(2, 5, 1, 2, [1, 1, 2, 2, 1], 0.5),
  test(9, 9, 1, 5, [1, 2, 3, 4, 5, 6, 7, 8, 9], 'last'),      // 126 teams, all valid
  test(9, 9, 1, 5, [1, 2, 3, 4, 5, 6, 7, 8, 9], 'first'),
  random(9, 17, 1, 5, 0.37),
  random(9, 17, 1, 5, 'last'),
  random(5, 17, 1, 5, 0.8),                                   // five skills, five people: few valid teams
  random(4, 17, 1, 3, 0.5),
  random(9, 17, 1, 4, 0.99),
];

// Subtask 2.
const s2 = [
  test(3, 1, 4, 2, [1, 2, 3, 1], 'last'),                     // a single class
  test(3, 1, 3, 2, [1, 2, 3], 0.5),
  test(5, 2, 4, 4, [1, 2, 3, 4, 5, 1, 2, 3], 'first'),        // at most two from each class
  test(9, 3, 4, 5, [1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 2, 3], 0.5),
  random(9, 17, 4, 5, 'first'),
  random(9, 17, 4, 5, 'last'),                                // the whole list has to be walked
  random(9, 17, 4, 5, 0.5),
  random(9, 17, 4, 5, 0.9),
  random(5, 17, 4, 5, 0.7),
  random(9, 10, 4, 5, 0.3),
  random(6, 17, 3, 4, 0.6),
  random(2, 17, 4, 2, 0.75),
  random(9, 17, 2, 5, 0.45),
];

// test() returns null when no valid team exists; a hand-written case must never do that.
for (const [i, t] of [...s1, ...s2].entries()) if (!t) throw new Error(`test ${i + 1} has no valid team`);

export default { subtasks: [{ points: 40, tests: s1 }, { points: 60, tests: s2 }] };
