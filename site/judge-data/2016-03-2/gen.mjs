import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20160312);

const flip = (x) => [...x].reverse();
/** Clockwise by 90 degrees. */
const turn = (x) => x[0].map((_, j) => x.map((row) => row[j]).reverse());
/** Anticlockwise by 90 degrees. */
const turnBack = (x) => x[0].map((_, j) => x.map((row) => row[row.length - 1 - j]));

/**
 * a: the matrix A; ops: the operations done to it (0 turn, 1 flip). The test shows B.
 * flips: only flips (subtask 1). Checks the promises of the statement.
 */
function lit(a, ops, flips = false) {
  if (ops.length < 1 || ops.length > 10 || ops.some((v) => v !== 0 && v !== 1) || (flips && ops.includes(0))) throw new Error('bad operations');
  if (a.length < 1 || a.length > 10 || a[0].length < 1 || a[0].length > 10) throw new Error('bad size');
  if (a.some((row) => row.length !== a[0].length || row.some((v) => !Number.isInteger(v) || v < 0 || v > 9))) throw new Error('bad cell');
  let b = a;
  for (const op of ops) b = op === 1 ? flip(b) : turn(b);
  return { input: `${b.length} ${b[0].length} ${ops.length}\n${b.map((row) => row.join(' ')).join('\n')}\n${ops.join(' ')}\n` };
}
const grid = (rows, cols) => Array.from({ length: rows }, () => Array.from({ length: cols }, () => r.int(0, 9)));
const ops = (m, turns) => Array.from({ length: m }, () => (r.int(1, 100) <= turns ? 0 : 1));
/** Every cell different (as far as ten digits go): numbered row by row. */
const counted = (rows, cols) => Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => (i * cols + j) % 10));

/** A random case on which undoing the operations in the wrong order gives another matrix. */
function telling(rows, cols, m, turns) {
  const undo = (b, list) => { let x = b; for (const op of list) x = op === 1 ? flip(x) : turnBack(x); return x; };
  for (let tries = 0; tries < 5000; tries++) {
    const a = grid(rows, cols), list = ops(m, turns);
    let b = a;
    for (const op of list) b = op === 1 ? flip(b) : turn(b);
    if (JSON.stringify(undo(b, list)) !== JSON.stringify(a)) return lit(a, list);
  }
  throw new Error(`no telling case for ${rows} ${cols} ${m}`);
}

// Subtask 1: only flips.
const s1 = [
  lit([[3, 4], [1, 2]], [1, 1, 1], true),
  lit([[1, 2, 3]], [1], true),                     // one row: a flip changes nothing
  lit([[1], [2], [3]], [1], true),
  lit([[1], [2], [3]], [1, 1], true),              // twice: back again
  lit(counted(3, 4), [1], true),
  lit(counted(4, 3), [1, 1, 1, 1, 1], true),
  lit(grid(10, 10), [1, 1, 1, 1, 1, 1, 1, 1, 1, 1], true),
  lit(grid(10, 10), [1, 1, 1, 1, 1, 1, 1, 1, 1], true),
  lit(grid(9, 2), [1, 1, 1], true),
  lit(grid(5, 7), [1], true),
];

// Subtask 2.
const s2 = [
  lit([[1, 2], [3, 4], [5, 6]], [0, 1]),
  lit([[1, 1], [1, 3], [2, 1]], [1, 0, 0]),
  lit([[2, 1, 3], [1, 2, 3]], [0, 1]),
  lit(counted(2, 3), [0]),                          // one turn
  lit(counted(2, 3), [0, 0]),                       // half a turn
  lit(counted(2, 3), [0, 0, 0]),
  lit(counted(2, 3), [0, 0, 0, 0]),                 // all the way round
  lit(counted(3, 3), [1, 0]),                       // flip then turn ...
  lit(counted(3, 3), [0, 1]),                       // ... is not turn then flip
  lit([[7]], [0, 1, 0]),
  lit([[1, 2, 3, 4, 5, 6, 7, 8, 9, 0]], [0]),       // 1 x 10 becomes 10 x 1
  lit([[1, 2, 3, 4, 5, 6, 7, 8, 9, 0]], [0, 1, 0]),
  lit(counted(10, 1), [0, 0, 0]),
  lit(grid(10, 10), ops(10, 50)),
  lit(grid(10, 10), ops(10, 80)),
  lit(grid(10, 7), ops(10, 50)),
  lit(grid(7, 10), ops(9, 50)),
  lit(grid(3, 8), ops(10, 30)),
  lit(grid(8, 3), ops(7, 60)),
  lit(grid(2, 9), [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
  lit(grid(6, 4), [0, 1, 0, 1, 0, 1, 0, 1, 0, 1]),
  lit(grid(4, 6), [1, 0, 1, 0, 1, 0, 1, 0, 1]),
  lit(counted(5, 2), ops(10, 50)),
  lit(counted(2, 5), ops(10, 70)),
  lit(grid(10, 10), [0]),
  lit(grid(9, 10), [1, 0]),
  telling(10, 10, 10, 50),                          // the order of the operations matters
  telling(3, 7, 4, 50),
  telling(6, 9, 4, 30),                             // (with an odd number of operations the order never matters)
  telling(10, 4, 10, 70),
  telling(5, 5, 2, 50),
  telling(8, 2, 6, 40),
];

export default { subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
export { flip, turn, turnBack };
