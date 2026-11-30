import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261213);
const lit = (rows) => ({ input: `${rows.length} ${rows[0].length}\n${rows.join('\n')}\n` });
const random = (R, C, percent) =>
  lit(Array.from({ length: R }, () => Array.from({ length: C }, () => (r.int(1, 100) <= percent ? '#' : '.')).join('')));

// Subtask 1: R, C <= 20.
const s1 = [
  lit(['.']),
  lit(['#']),
  lit(['#.#', '.#.', '#.#']),                       // diagonals do not join: five islands
  lit(['##..#.', '#..##.', '...#..', '##...#']),
  lit(['###', '#.#', '###']),                       // a ring is one island
  lit(['#####', '.....', '#####']),
  lit(['#'.repeat(20)]),
  lit(Array.from({ length: 20 }, () => '#')),
  lit(Array.from({ length: 20 }, () => '#'.repeat(20))),
  random(20, 20, 30),
  random(20, 20, 55),
  random(20, 20, 70),
  random(13, 17, 50),
];

// Subtask 2: R, C <= 200.
const s2 = [
  { params: [1, 200, 200, 0, 45], label: '200 × 200，隨機' },
  { params: [2, 200, 200, 0, 60], label: '200 × 200，陸地比較多' },
  { params: [3, 200, 200, 1, 0], label: '200 × 200，全部是陸地' },
  { params: [4, 200, 200, 2, 0], label: '200 × 200，棋盤狀，每座島只有一格' },
  { params: [5, 200, 200, 3, 0], label: '200 × 200，一座彎來彎去的長島' },
  { params: [6, 200, 200, 4, 0], label: '200 × 200，很多一樣大的長方形島' },
  { params: [7, 1, 200, 0, 50], label: '1 × 200' },
  { params: [8, 199, 200, 0, 35], label: '199 × 200，陸地比較少' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 40, tests: s1 }, { points: 60, tests: s2 }] };
