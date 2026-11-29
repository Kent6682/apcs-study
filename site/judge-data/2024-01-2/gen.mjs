import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20240112);

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = UPPER.toLowerCase();
const lit = (hive, moves) => ({ input: `${hive.length} ${hive[0].length} ${moves.length}\n${hive.join('\n')}\n${moves.join(' ')}\n` });
const hive = (m, n, letters) => Array.from({ length: m }, () => Array.from({ length: n }, () => letters[r.int(0, letters.length - 1)]).join(''));
const moves = (k, dirs = [0, 1, 2, 3, 4, 5]) => Array.from({ length: k }, () => dirs[r.int(0, dirs.length - 1)]);

// Subtask 1: two rows.
const s1 = [
  lit(['ab', 'cd'], [0]),                       // one step up
  lit(['ab', 'cd'], [3]),                       // straight into the wall: stays on c
  lit(['abc', 'DEf'], [1, 0, 4, 3]),
  lit(['aA', 'Aa'], [1, 0, 4, 2]),              // only two kinds: upper and lower case differ
  lit(['x', 'y'], [1, 4, 2, 5, 0, 3]),          // a single column
  lit(['abcd', 'efgh'], [2, 2, 5, 5, 4, 4]),    // right-down from the bottom row and left-up from the left edge fail
  lit(hive(2, 20, UPPER + LOWER), moves(100)),
  lit(hive(2, 20, 'aA'), moves(100)),
  lit(hive(2, 20, UPPER + LOWER), moves(100, [1, 1, 1, 0, 3, 4])),   // drifts to the right edge
  lit(hive(2, 3, 'abcABC'), moves(40)),
  lit(hive(2, 20, 'abcdeABCDE'), moves(100)),
  lit(hive(2, 8, 'qQ'), moves(30)),
  lit(hive(2, 20, 'gGhHiIjJkK'), moves(100, [1, 1, 0, 3, 4])),
  lit(hive(2, 20, 'z'), moves(100)),            // one letter everywhere
];

// Subtask 2.
const s2 = [
  lit(['xyz', 'XYZ', 'xYz'], [3, 0, 0, 1, 2]),
  lit(['a'], [0, 1, 2, 3, 4, 5]),               // a single cell: never moves
  lit(['abc', 'def', 'ghi'], [0, 0, 1, 1, 2, 2]),   // up the left side, along the top, then down-right off the edge
  lit(['abc', 'def', 'ghi'], [1, 1, 5, 5, 5]),      // left-up along the diagonal
  lit(hive(20, 20, UPPER + LOWER), moves(100)),
  lit(hive(20, 20, UPPER + LOWER), moves(100, [0, 0, 1, 2])),
  lit(hive(20, 20, 'abcABC'), moves(100, [0, 1, 5])),
  lit(hive(20, 1, UPPER + LOWER), moves(100)),
  lit(hive(1, 20, UPPER + LOWER), moves(100)),
  lit(hive(7, 13, 'mnopMNOP'), moves(77)),
  lit(hive(20, 20, 'aAbB'), moves(100)),
  lit(hive(5, 5, 'xXyYzZ'), moves(60)),
  lit(hive(12, 20, 'rRsStTuUvVwW'), moves(100, [0, 1, 1, 2, 4])),
  lit(hive(20, 20, UPPER + LOWER), moves(1)),
  lit(hive(20, 20, UPPER), moves(100, [0, 1])),     // climbs to the top-right corner and stays
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
