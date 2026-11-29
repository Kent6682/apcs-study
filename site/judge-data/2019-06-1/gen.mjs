import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20190611);

/** Four rows of four scores: home 1, away 1, home 2, away 2. Checks the promises of the statement. */
function lit(rows) {
  if (rows.length !== 4 || rows.some((row) => row.length !== 4 || row.some((v) => !Number.isInteger(v) || v < 0 || v > 100))) throw new Error('bad scores');
  const total = rows.map((row) => row.reduce((x, y) => x + y, 0));
  if (total[0] === total[1] || total[2] === total[3]) throw new Error('a game ends level');
  return { input: rows.map((row) => row.join(' ')).join('\n') + '\n' };
}
/**
 * What is printed. The answer, or what a typical mistake would print:
 *  quarters: the team that wins more quarters wins the game     sum: the points of both games are added up
 *  first: only the first game decides                           flip: prints away:home
 */
function report(rows, slip = '') {
  const total = rows.map((row) => row.reduce((x, y) => x + y, 0));
  const lines = slip === 'flip' ? [`${total[1]}:${total[0]}`, `${total[3]}:${total[2]}`] : [`${total[0]}:${total[1]}`, `${total[2]}:${total[3]}`];
  let wins = 0;
  for (let game = 0; game < 2; game++) {
    const home = rows[2 * game], away = rows[2 * game + 1];
    let homeWon = total[2 * game] > total[2 * game + 1];
    if (slip === 'quarters') {
      const won = home.filter((v, i) => v > away[i]).length, lost = home.filter((v, i) => v < away[i]).length;
      homeWon = won > lost;
    }
    if (homeWon) wins++;
  }
  let result = wins === 2 ? 'Win' : wins === 0 ? 'Lose' : 'Tie';
  if (slip === 'sum') result = total[0] + total[2] > total[1] + total[3] ? 'Win' : total[0] + total[2] < total[1] + total[3] ? 'Lose' : 'Tie';
  if (slip === 'first') result = total[0] > total[1] ? 'Win' : 'Lose';
  return [...lines, result].join('\n');
}
/** Scores near `mid` (so that the games are close) on which every one of the listed mistakes prints something else. */
function telling(mid, spread, slips) {
  for (let tries = 0; tries < 200000; tries++) {
    const rows = Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => Math.max(0, Math.min(100, mid + r.int(-spread, spread)))));
    const total = rows.map((row) => row.reduce((x, y) => x + y, 0));
    if (total[0] === total[1] || total[2] === total[3]) continue;
    const right = report(rows);
    if (slips.every((slip) => report(rows, slip) !== right)) return lit(rows);
  }
  throw new Error(`no telling scores for ${slips}`);
}

const tests = [
  lit([[87, 87, 87, 87], [78, 78, 78, 78], [78, 78, 78, 78], [87, 87, 87, 87]]),   // one game each
  lit([[100, 100, 100, 100], [0, 0, 0, 0], [100, 100, 100, 100], [100, 100, 100, 99]]),
  lit([[0, 0, 0, 0], [0, 0, 0, 1], [0, 0, 0, 0], [1, 0, 0, 0]]),                 // 0:1 twice
  lit([[0, 0, 0, 1], [0, 0, 0, 0], [0, 0, 0, 0], [100, 100, 100, 100]]),         // 1:0, then 0:400
  lit([[9, 9, 9, 9], [10, 10, 10, 5], [10, 10, 10, 5], [9, 9, 9, 9]]),           // one point apart; three quarters to the loser
  lit([[30, 0, 0, 0], [7, 7, 7, 7], [1, 1, 1, 50], [13, 13, 13, 13]]),           // one big quarter wins the game
  lit([[5, 6, 7, 8], [8, 7, 6, 6], [50, 60, 70, 80], [80, 70, 60, 49]]),         // two digits against three
  telling(20, 10, ['quarters', 'sum', 'first', 'flip']),
  telling(25, 12, ['quarters', 'sum', 'first', 'flip']),
  telling(50, 50, ['quarters', 'sum', 'first', 'flip']),
  telling(80, 20, ['quarters', 'sum', 'first', 'flip']),
  telling(10, 10, ['quarters', 'sum', 'first', 'flip']),
  telling(22, 8, ['quarters', 'sum', 'flip']),
  telling(22, 8, ['quarters', 'first', 'flip']),
  telling(30, 30, ['quarters', 'flip']),
  telling(15, 6, ['quarters', 'flip']),
  telling(60, 40, ['sum', 'first', 'flip']),
  telling(24, 5, ['sum', 'flip']),
  telling(24, 5, ['quarters', 'sum', 'flip']),
  telling(95, 5, ['quarters', 'sum', 'first', 'flip']),
  telling(3, 3, ['quarters', 'sum', 'first', 'flip']),
  telling(40, 15, ['quarters', 'first', 'flip']),
];

export default { subtasks: [{ points: 100, tests }] };
