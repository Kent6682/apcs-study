import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261205);
const lit = (g) => ({ input: `${g.length} ${g[0].length}\n${g.map((row) => row.join(' ')).join('\n')}\n` });
const make = (R, C, f) => Array.from({ length: R }, (_, i) => Array.from({ length: C }, (_, j) => f(i, j)));
const random = (R, C, percent) => lit(make(R, C, () => (r.int(1, 100) <= percent ? 1 : 0)));

const tests = [
  lit([[0]]),
  lit([[1]]),
  lit([[0, 1, 0, 1, 1, 0, 0]]),                         // one row: only left and right
  lit([[1], [0], [0], [1], [0]]),                       // one column: only up and down
  lit(make(3, 3, (i, j) => (i === 1 && j === 1 ? 0 : 1))),   // a safe cell surrounded by 8 mines
  lit(make(4, 5, () => 1)),                             // mines everywhere
  lit(make(4, 5, () => 0)),                             // no mines at all
  lit(make(6, 6, (i, j) => (i + j) % 2)),               // a chessboard
  lit(make(5, 7, (i, j) => (i === 0 || j === 0 || i === 4 || j === 6 ? 1 : 0))),  // mines on the border
  random(50, 50, 15),
  random(50, 50, 50),
  random(50, 49, 85),
  random(17, 50, 30),
  random(50, 1, 40),
  random(1, 50, 40),
];

export default { subtasks: [{ points: 100, tests }] };
