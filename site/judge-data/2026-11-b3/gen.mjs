import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261123);

const DR = [1, 0, -1, 0];
const DC = [0, 1, 0, -1];

/** Same rules as the reference solution; used to pick mazes with interesting answers. */
function solve(grid, ops) {
  const H = grid.length, W = grid[0].length;
  let row = 0, col = 0;
  grid.forEach((line, i) => {
    const j = line.indexOf('S');
    if (j >= 0) [row, col] = [i, j];
  });
  const roll = (d) => {
    let hit = false;
    for (;;) {
      const nr = row + DR[d], nc = col + DC[d];
      if (nr < 0 || nr >= H || nc < 0 || nc >= W || grid[nr][nc] === '#') break;
      [row, col] = [nr, nc];
      if (grid[row][col] === 'E') hit = true;
    }
    return hit;
  };
  let d = 0;
  if (roll(d)) return 0;
  for (let i = 0; i < ops.length; i++) {
    d = (d + (ops[i] === 'A' ? 1 : 3)) % 4;
    if (roll(d)) return i + 1;
  }
  return -1;
}

const fmt = (grid, ops) => ({ input: `${grid.length} ${grid[0].length}\n${grid.join('\n')}\n${ops}\n` });
const lit = (ops, ...grid) => fmt(grid, ops);

function randomMaze(H, W, wall) {
  const cells = Array.from({ length: H }, () => Array.from({ length: W }, () => (r.next() < wall ? '#' : '.')));
  const sr = r.int(0, H - 1), sc = r.int(0, W - 1);
  let er, ec;
  do {
    er = r.int(0, H - 1);
    ec = r.int(0, W - 1);
  } while (er === sr && ec === sc);
  cells[sr][sc] = 'S';
  cells[er][ec] = 'E';
  return cells.map((line) => line.join(''));
}

const randomOps = (len, letters) => Array.from({ length: len }, () => letters[r.int(0, letters.length - 1)]).join('');

/** Keeps drawing mazes until the answer satisfies want(). */
function pick(H, W, wall, len, letters, want) {
  for (let tries = 0; tries < 200000; tries++) {
    const grid = randomMaze(H, W, wall);
    const ops = randomOps(len, letters);
    if (want(solve(grid, ops))) return fmt(grid, ops);
  }
  throw new Error(`no maze found for ${H}x${W} wall=${wall} len=${len} ${letters}`);
}

// Subtask 1: only A.
const s1 = [
  lit('A', 'S', 'E'),                                   // reached on step 0
  lit('AAAA', 'SE'),                                    // one row: reached when gravity points right
  lit('AAAAAAAA', 'S.E', '.#.', '...'),                 // goes round the outside and reaches E on the way up
  lit('AAA', 'S..', '.E.', '...'),                      // circles the border and never touches the centre
  lit('AAAAA', 'E#S'),                                  // walled off
  lit('A', 'S'.padEnd(49, '.') + 'E'),                  // a 1 x 50 corridor
  pick(8, 8, 0.2, 30, 'A', (a) => a >= 4),
  pick(12, 12, 0.25, 60, 'A', (a) => a >= 6),
  pick(50, 50, 0.1, 1000, 'A', (a) => a >= 5),
  pick(50, 50, 0.3, 1000, 'A', (a) => a === -1),
  pick(50, 50, 0.02, 1000, 'A', (a) => a >= 3),
  pick(20, 50, 0.15, 500, 'A', (a) => a >= 7),
];

// Subtask 2: A and C.
const s2 = [
  lit('C', 'ES'),                                       // C from "down" is "left"
  lit('CC', 'E', '.', 'S'),                             // two C's point gravity up
  lit('ACAC', 'S#', '.E'),                              // rocks between right and down; E is reached on step 1
  lit('CACACA', '.E', 'S#'),                            // never points up
  pick(8, 8, 0.2, 40, 'AC', (a) => a >= 5),
  pick(12, 12, 0.25, 80, 'AC', (a) => a >= 8),
  pick(50, 50, 0.1, 1000, 'AC', (a) => a >= 10),
  pick(50, 50, 0.1, 1000, 'AC', (a) => a >= 20),
  pick(50, 50, 0.3, 1000, 'AC', (a) => a === -1),
  pick(50, 50, 0.03, 1000, 'AAC', (a) => a >= 6),
  pick(50, 50, 0.2, 1000, 'ACC', (a) => a >= 12),
  pick(30, 30, 0.15, 1000, 'AC', (a) => a >= 30),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
