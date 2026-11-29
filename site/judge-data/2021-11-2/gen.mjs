import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20211112);

/** ops: [r, c, t]. Checks the promises of the statement by following where the posts are. */
function lit(m, n, ops) {
  if (m < 1 || m > 100 || n < 1 || n > 100 || ops.length < 1 || ops.length > 200) throw new Error('bad m, n or h');
  const posts = new Set();
  for (const [row, col, t] of ops) {
    if (row < 0 || row >= m || col < 0 || col >= n) throw new Error(`(${row}, ${col}) is outside`);
    const key = row * 1000 + col;
    if (t === 0) {
      if (posts.has(key)) throw new Error(`a post is already at (${row}, ${col})`);
      posts.add(key);
    } else if (t === 1) {
      if (!posts.has(key)) throw new Error(`no post at (${row}, ${col})`);
      posts.delete(key);
    } else throw new Error('bad operation');
  }
  return { input: `${m} ${n} ${ops.length}\n${ops.map((o) => o.join(' ')).join('\n')}\n` };
}

/**
 * h random operations. rows / cols: the rows and columns the posts are drawn
 * from (few of them, so that posts line up). removeP: chance of pulling a post out.
 */
function random(m, n, h, rows, cols, removeP) {
  const posts = [];
  const ops = [];
  for (let guard = 0; ops.length < h && guard < h * 50; guard++) {
    if (posts.length > 0 && (r.next() < removeP || posts.length === rows.length * cols.length)) {
      const at = r.int(0, posts.length - 1);
      const [row, col] = posts[at];
      posts.splice(at, 1);
      ops.push([row, col, 1]);
    } else {
      const row = rows[r.int(0, rows.length - 1)], col = cols[r.int(0, cols.length - 1)];
      if (posts.some(([a, b]) => a === row && b === col)) continue;
      posts.push([row, col]);
      ops.push([row, col, 0]);
    }
  }
  return lit(m, n, ops);
}
const range = (n) => Array.from({ length: n }, (_, i) => i);
const some = (n, count) => {
  const all = range(n);
  for (let i = all.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all.slice(0, Math.min(count, n));
};

// Subtask 1: one row.
const s1 = [
  lit(1, 1, [[0, 0, 0]]),
  lit(1, 5, [[0, 2, 0], [0, 2, 1]]),                                   // put in and pulled out again: 1, then 0
  lit(1, 9, [[0, 0, 0], [0, 8, 0]]),                                   // a line along the whole row
  lit(1, 9, [[0, 0, 0], [0, 8, 0], [0, 4, 0]]),                        // a post on the line: still 9
  lit(1, 9, [[0, 0, 0], [0, 8, 0], [0, 4, 0], [0, 4, 1]]),             // pulled out: the two ends are not joined again
  lit(1, 9, [[0, 0, 0], [0, 8, 0], [0, 4, 0], [0, 0, 1]]),             // an end pulled out: only the left half goes
  lit(1, 6, [[0, 1, 0], [0, 2, 0], [0, 3, 0], [0, 2, 1], [0, 2, 0]]),  // neighbours: no cells between them
  lit(1, 10, [[0, 2, 0], [0, 7, 0], [0, 2, 1], [0, 0, 0], [0, 9, 0], [0, 7, 1]]),
  random(1, 100, 200, [0], range(100), 0.3),
  random(1, 100, 200, [0], range(100), 0.5),
  random(1, 100, 200, [0], some(100, 12), 0.45),
  random(1, 100, 200, [0], range(100), 0.05),
  random(1, 30, 200, [0], range(30), 0.4),
  random(1, 100, 60, [0], range(100), 0.2),
  random(1, 7, 200, [0], range(7), 0.5),
];

// Subtask 2.
const s2 = [
  lit(3, 3, [[1, 1, 0]]),
  lit(5, 5, [[0, 2, 0], [4, 2, 0], [2, 0, 0], [2, 4, 0]]),             // the second pair's line crosses the first: 9 cells, the crossing counted once
  lit(5, 5, [[0, 2, 0], [4, 2, 0], [2, 0, 0], [2, 4, 0], [0, 2, 1]]),  // one of the crossing lines goes: the crossing cell stays taken
  lit(5, 5, [[0, 2, 0], [4, 2, 0], [2, 0, 0], [2, 4, 0], [2, 2, 0]]),  // a post right on the crossing
  lit(5, 5, [[0, 2, 0], [4, 2, 0], [2, 0, 0], [2, 4, 0], [2, 2, 0], [2, 2, 1]]),   // and pulled out again: nothing is left of the lines
  lit(4, 4, [[0, 0, 0], [0, 3, 0], [3, 3, 0], [3, 0, 0], [0, 0, 1], [0, 0, 0]]),   // a corner of the frame pulled out and put back
  lit(100, 100, [[0, 0, 0], [99, 0, 0], [99, 99, 0], [0, 99, 0]]),     // the frame of the whole hall
  random(100, 100, 200, range(100), range(100), 0.2),
  random(100, 100, 200, some(100, 8), some(100, 8), 0.3),
  random(100, 100, 200, some(100, 5), some(100, 14), 0.45),
  random(100, 100, 200, some(100, 14), some(100, 5), 0.1),
  random(100, 100, 200, some(100, 3), range(100), 0.35),
  random(20, 20, 200, range(20), range(20), 0.3),
  random(10, 10, 200, range(10), range(10), 0.5),
  random(100, 100, 200, some(100, 10), some(100, 10), 0.5),
  random(6, 100, 200, range(6), some(100, 20), 0.25),
  random(100, 2, 200, range(100), [0, 1], 0.3),
  random(3, 3, 200, range(3), range(3), 0.5),
];

export default { subtasks: [{ points: 50, tests: s1 }, { points: 50, tests: s2 }] };
