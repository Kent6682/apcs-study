import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20251112);

/** Can the jobs be done in this order with at least `gap` between neighbours? */
function fits(order, jobs, gap) {
  let freeAt = 0;
  for (const j of order) {
    const [s, d, t] = jobs[j];
    const start = Math.max(s, freeAt);
    if (start + t > d) return false;
    freeAt = start + t + gap;
  }
  return true;
}

function permutations(n) {
  const out = [];
  const go = (cur, used) => {
    if (cur.length === n) return void out.push([...cur]);
    for (let i = 0; i < n; i++) {
      if (used[i]) continue;
      used[i] = true;
      cur.push(i);
      go(cur, used);
      cur.pop();
      used[i] = false;
    }
  };
  go([], Array(n).fill(false));
  return out;
}

/** The statement promises that some schedule exists. */
const possible = (jobs) => permutations(jobs.length).some((order) => fits(order, jobs, 0));

function lit(jobs) {
  for (const [s, d, t] of jobs) if (s < 0 || d > 1000 || s >= d || t < 1 || t > d - s) throw new Error(`bad job ${s} ${d} ${t}`);
  if (!possible(jobs)) throw new Error(`no schedule: ${JSON.stringify(jobs)}`);
  return { input: `${jobs.length}\n${jobs.map((j) => j.join(' ')).join('\n')}\n` };
}

/** Random jobs inside [0, horizon]; redrawn until a schedule exists. */
function random(n, horizon, maxT, slack) {
  for (let tries = 0; tries < 20000; tries++) {
    const jobs = Array.from({ length: n }, () => {
      const t = r.int(1, maxT);
      const s = r.int(0, Math.max(0, horizon - t));
      const d = Math.min(horizon, s + t + r.int(0, slack));
      return [s, d, t];
    });
    if (possible(jobs)) return lit(jobs);
  }
  throw new Error(`no schedule found: n=${n}`);
}

// Subtask 1: at most three jobs.
const s1 = [
  lit([[0, 1, 1], [1, 2, 1]]),                    // back to back
  lit([[0, 1000, 1], [0, 1000, 1]]),              // 998 between them
  lit([[0, 10, 2], [0, 10, 3]]),
  lit([[5, 6, 1], [0, 1000, 500]]),               // the long job must come after the short one
  lit([[0, 20, 2], [8, 12, 4], [0, 20, 2]]),
  lit([[0, 3, 3], [3, 5, 2], [5, 9, 1]]),
  lit([[10, 30, 5], [0, 12, 4], [20, 60, 10]]),   // the input order is not the best order
  random(3, 30, 6, 8),
  random(3, 1000, 100, 300),
  random(3, 1000, 300, 50),
  random(2, 1000, 400, 200),
  random(3, 60, 10, 60),
];

// Subtask 2.
const s2 = [
  lit(Array.from({ length: 8 }, () => [0, 1000, 1])),                  // 8 jobs of length 1: (1000 - 8) / 7 = 141
  lit(Array.from({ length: 8 }, () => [0, 1000, 125])),                // exactly full: 0
  lit(Array.from({ length: 8 }, (_, i) => [i * 100, i * 100 + 50, 50])),   // fixed places, 50 apart
  lit(Array.from({ length: 8 }, (_, i) => [(7 - i) * 120, (7 - i) * 120 + 100, 20])),   // given in reverse order
  random(8, 1000, 60, 400),
  random(8, 1000, 100, 150),
  random(8, 1000, 20, 1000),
  random(8, 300, 30, 80),
  random(7, 1000, 120, 200),
  random(8, 200, 20, 40),
  random(6, 1000, 150, 100),
  random(8, 1000, 5, 700),
  random(5, 100, 15, 30),
  random(8, 500, 50, 250),
];

export default { subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
