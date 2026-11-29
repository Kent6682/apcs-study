import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20231013);

/** Checks the promises of the statement. */
function lit(...rows) {
  const m = rows[0].length;
  if (rows.length < 1 || rows.length > 500 || m < 1 || m > 500) throw new Error('bad size');
  for (const row of rows) {
    if (row.length !== m) throw new Error(`rows of different lengths: ${rows}`);
    if (!/^[FH7IXLJ0]+$/.test(row)) throw new Error(`bad character in ${row}`);
  }
  if (rows.every((row) => /^0+$/.test(row))) throw new Error('no pipe at all');
  return { input: `${rows.length} ${m}\n${rows.join('\n')}\n` };
}

/** Every cell at random. zero: chance of an empty cell. */
function random(n, m, zero, letters) {
  for (;;) {
    const rows = Array.from({ length: n }, () =>
      Array.from({ length: m }, () => (r.next() < zero ? '0' : letters[r.int(0, letters.length - 1)])).join(''));
    if (!rows.every((row) => /^0+$/.test(row))) return lit(...rows);
  }
}

const PLAIN = 'FH7ILJ';
const ALL = 'FH7ILJX';

// Subtask 1: no X.
const s1 = [
  lit('H'),                         // a pipe alone is a block of size 1
  lit('FI'),                        // F opens to the right, but I has no opening to the left
  lit('7F'),                        // side by side, both facing away
  lit('H', 'H'),                    // stacked, but neither opens up or down
  lit('F7', 'LJ'),                  // a ring of four
  lit('JL', '7F'),                  // four corners all facing outwards
  lit('FH7', 'IHI', 'LHJ'),         // the H in the middle touches nothing that opens towards it
  lit('F7F7', 'LJLJ'),              // two rings side by side: they do not join
  // many neighbours where only one of the two opens towards the other
  random(4, 6, 0, PLAIN),
  random(10, 10, 0, PLAIN),
  random(10, 10, 0.3, PLAIN),
  random(12, 30, 0, 'FH7'),
  random(30, 12, 0, 'ILJ'),
  random(35, 35, 0.1, PLAIN),
  { params: [1, 500, 500, 1, 0, 0], label: '500 × 500，一條管線繞過每一格' },
  { params: [22, 500, 500, 1, 2000, 0], label: '500 × 500，長管線被切了兩千刀' },
  { params: [3, 500, 500, 5, 0, 0], label: '500 × 500，一條管線直向繞過每一格' },
  { params: [23, 500, 499, 5, 5000, 0], label: '500 × 499，直向長管線被切了五千刀' },
  { params: [21, 300, 300, 2, 0, 0], label: '300 × 300，每一格隨機，沒有空格' },
  { params: [7, 499, 500, 4, 6, 0], label: '499 × 500，一圈套一圈，其中幾圈被切斷' },
  { params: [8, 1, 500, 2, 50, 0], label: '只有一列' },
];

// Subtask 2.
const s2 = [
  lit('X'),
  lit('0X0', 'XXX', '0X0'),
  lit('XI', 'HX'),                  // X opens every way, but its neighbours do not open back
  lit('FX7', 'X0X', 'LXJ'),
  random(5, 8, 0, ALL),
  random(10, 10, 0, 'XH'),
  random(20, 20, 0, 'XFJ'),
  random(35, 35, 0, ALL),
  { params: [11, 500, 500, 3, 0, 0], label: '500 × 500，全部都是 X' },
  { params: [12, 500, 500, 3, 400, 0], label: '500 × 500，X 和很多空格' },
  { params: [13, 500, 500, 3, 300, 100], label: '500 × 500，X、空格和其他水管' },
  { params: [14, 500, 500, 3, 0, 500], label: '500 × 500，一半 X 一半其他水管' },
  { params: [24, 400, 400, 2, 0, 1], label: '400 × 400，每一格隨機，沒有空格' },
  { params: [16, 500, 500, 1, 60, 1], label: '500 × 500，長管線上插了幾個 X' },
  { params: [17, 500, 500, 3, 420, 0], label: '500 × 500，X 被空格分成很多塊' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
