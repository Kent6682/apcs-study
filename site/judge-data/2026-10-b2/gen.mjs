import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261012);

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const word = (len, letters = LETTERS) => Array.from({ length: len }, () => letters[r.int(0, letters.length - 1)]).join('');

/** words: [r, c, D, w] with a 1-based start. */
const test = (R, C, words) => ({ input: `${R} ${C} ${words.length}\n${words.map((w) => w.join(' ')).join('\n')}\n` });

/**
 * Random words. Some are built to agree with what is already on the board, so that
 * crossings succeed; the rest are plain random and mostly clash or run off the edge.
 */
function random(R, C, K, maxLen, letters, onlyRow = false) {
  const board = Array.from({ length: R }, () => Array(C).fill(''));
  const words = [];
  for (let q = 0; q < K; q++) {
    const d = onlyRow ? 0 : r.int(0, 1);
    const sr = r.int(1, R), sc = r.int(1, C);
    const room = d === 0 ? C - sc + 1 : R - sr + 1;
    const mode = r.next();
    let len = r.int(2, Math.max(2, Math.min(maxLen, mode < 0.15 ? room + 3 : room)));
    len = Math.min(len, 200);
    let w = '';
    for (let i = 0; i < len; i++) {
      const rr = sr - 1 + (d === 1 ? i : 0), cc = sc - 1 + (d === 0 ? i : 0);
      const there = rr < R && cc < C ? board[rr][cc] : '';
      // mode < 0.6: copy the letters already there, so the word fits.
      w += there && mode < 0.6 ? there : letters[r.int(0, letters.length - 1)];
    }
    words.push([sr, sc, d, w]);
    // Apply the same rule as the reference solution so later words see the right board.
    let ok = true;
    for (let i = 0; i < len && ok; i++) {
      const rr = sr - 1 + (d === 1 ? i : 0), cc = sc - 1 + (d === 0 ? i : 0);
      if (rr >= R || cc >= C || (board[rr][cc] && board[rr][cc] !== w[i])) ok = false;
    }
    if (ok) for (let i = 0; i < len; i++) board[sr - 1 + (d === 1 ? i : 0)][sc - 1 + (d === 0 ? i : 0)] = w[i];
  }
  return test(R, C, words);
}

// Subtask 1: one row, horizontal words only.
const s1 = [
  test(1, 2, [[1, 1, 0, 'AB']]),
  test(1, 5, [[1, 1, 0, 'ABCDEF']]),                             // too long: nothing is placed
  test(1, 9, [[1, 1, 0, 'HELLO'], [1, 5, 0, 'OWL'], [1, 3, 0, 'LLO']]),   // LLO lies inside HELLO: its ends show
  test(1, 9, [[1, 1, 0, 'HELLO'], [1, 5, 0, 'AXE'], [1, 7, 0, 'XE']]),    // AXE clashes, so XE finds empty cells
  test(1, 8, [[1, 2, 0, 'CAT'], [1, 2, 0, 'CAT'], [1, 3, 0, 'ATE']]),     // the same word twice
  test(1, 6, [[1, 5, 0, 'GO'], [1, 6, 0, 'ON'], [1, 4, 0, 'AGO']]),       // ON runs off the edge
  test(1, 200, [[1, 1, 0, word(200)]]),
  test(1, 200, [[1, 1, 0, 'A'.repeat(200)], [1, 50, 0, 'A'.repeat(100)], [1, 101, 0, 'AB']]),
  random(1, 30, 12, 8, 'AB', true),
  random(1, 200, 100, 20, 'ABC', true),
  random(1, 200, 100, 60, LETTERS, true),
];

// Subtask 2.
const s2 = [
  test(3, 3, [[1, 2, 1, 'TOP'], [2, 1, 0, 'COW']]),              // cross in the middle
  test(3, 3, [[1, 2, 1, 'TOP'], [2, 1, 0, 'CAW']]),              // clash in the middle: second word dropped
  test(2, 2, [[1, 1, 0, 'AB'], [1, 1, 1, 'AC'], [2, 1, 0, 'CD'], [1, 2, 1, 'BD']]),   // a full 2 x 2 square of ends
  test(4, 4, [[4, 1, 0, 'EDGE'], [1, 4, 1, 'SIDE'], [3, 3, 1, 'UP'], [2, 2, 0, 'ABCD']]),   // UP and ABCD do not fit
  test(5, 1, [[1, 1, 1, 'TOWER'], [2, 1, 1, 'OWE'], [5, 1, 0, 'RR']]),   // a single column
  random(8, 8, 20, 6, 'ABC'),
  random(15, 15, 60, 10, 'AB'),
  random(50, 50, 100, 30, 'ABCD'),
  // The printed board must stay under 32 KB (see gen-tests.mjs), so the
  // largest boards are 150 x 200 and 200 x 150 rather than 200 x 200.
  random(150, 200, 100, 200, LETTERS),
  random(200, 150, 100, 200, 'AB'),
  random(200, 3, 100, 200, 'ABC'),
  random(30, 200, 100, 80, 'A'),                                 // one letter only: nothing ever clashes
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
