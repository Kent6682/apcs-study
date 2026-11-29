import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261102);

function grid(R, C, [hlo, hhi], [vlo, vhi], trap = false) {
  const lines = [`${R} ${C}`];
  for (let i = 0; i < R; i++) {
    lines.push(Array.from({ length: C - 1 }, () => (trap && i === R - 1 ? 1000 : r.int(hlo, hhi))).join(' '));
  }
  for (let i = 0; i + 1 < R; i++) lines.push(Array.from({ length: C }, () => r.int(vlo, vhi)).join(' '));
  return { input: lines.join('\n') + '\n' };
}

// Subtask 1: R, C <= 5.
const s1 = [
  { input: '1 1\n\n' },                        // a single junction
  { input: '1 5\n7 7 7 7\n' },                 // one row: every start is already in the southernmost row
  { input: '5 1\n\n\n\n\n\n-5\n2\n4\n1\n' },    // one column: best to start in row 2
  { input: '2 4\n5 -9 5\n1 1 1\n-3 -3 -3 4\n' }, // must cross the -9 street to reach the only good way down
  { input: '3 2\n-4\n6\n0\n-1 -1\n-2 3\n' },    // better to start in the middle row than at the top
  grid(5, 5, [-20, 20], [-20, 20]),
  grid(5, 5, [-20, 20], [-20, 20], true),
  grid(5, 5, [1, 9], [-30, -10], true),        // walk a whole row, then pay to go down
  grid(4, 5, [-9, -1], [-9, -1], true),        // everything negative: answer 0
  grid(5, 3, [-1000, 1000], [-1000, 1000]),
];

// Subtask 2.
const s2 = [
  grid(8, 9, [-50, 50], [-50, 50], true),
  { params: [1, 100, 100, -1000, 1000, -1000, 1000, 0, 0], label: '100 × 100，好玩度 −1000 到 1000' },
  { params: [2, 100, 100, -1000, 1000, -1000, 1000, 1, 0], label: '100 × 100，最南列的街道都是 1000' },
  { params: [3, 100, 100, 1, 1000, 1, 1000, 1, 0], label: '100 × 100，全部是正的' },
  { params: [4, 100, 100, -1000, -1, -1000, -1, 1, 0], label: '100 × 100，只有最南列的街道是正的' },
  { params: [5, 100, 100, 1, 1000, -1000, -500, 0, 0], label: '100 × 100，東西向是正的，南北向是負的' },
  { params: [6, 100, 100, -1000, -500, 1, 1000, 0, 0], label: '100 × 100，東西向是負的，南北向是正的' },
  { params: [7, 100, 1, 0, 0, -1000, 1000, 0, 0], label: '100 列、1 行' },
  { params: [8, 2, 100, -1000, 1000, -1000, 1000, 1, 0], label: '2 列、100 行' },
  { params: [9, 100, 2, -50, 100, -100, 50, 0, 0], label: '100 列、2 行' },
  { params: [10, 1, 100, 1, 1000, 0, 0, 0, 0], label: '1 列、100 行' },
  { params: [11, 100, 100, -1000, 1000, -1000, 1000, 0, 60], label: '100 × 100，北邊 60 列全部是負的' },
  { params: [12, 100, 100, 1, 1000, 1, 1000, 1, 97], label: '100 × 100，只有最南邊幾列是正的' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 80, tests: s2 }] };
