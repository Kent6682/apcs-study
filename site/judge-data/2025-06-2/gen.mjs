import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20250602);

function make(m, n, k, letters, maxTurn) {
  const lines = [`${m} ${n} ${k}`];
  for (let i = 0; i < m; i++) {
    let s = '';
    for (let j = 0; j < n; j++) s += String.fromCharCode(97 + r.int(0, letters - 1));
    lines.push(s);
  }
  for (let i = 0; i < k; i++) {
    const row = [];
    for (let j = 0; j < m; j++) row.push(r.int(-maxTurn, maxTurn));
    lines.push(row.join(' '));
  }
  return { input: lines.join('\n') + '\n' };
}

// Subtask 1: m = 3.
const s1 = [make(3, 1, 1, 3, 100), make(3, 5, 4, 2, 3), make(3, 30, 30, 3, 100), make(3, 29, 30, 26, 100)];
const s2 = [
  make(1, 7, 5, 26, 100),
  make(2, 4, 6, 2, 9),
  make(30, 30, 30, 2, 100),
  make(30, 30, 30, 26, 100),
  make(17, 23, 30, 4, 100),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
