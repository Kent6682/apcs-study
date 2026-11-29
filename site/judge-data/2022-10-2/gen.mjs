import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20221012);

const HEIGHT = { A: 4, B: 1, C: 2, D: 2, E: 3 };

/** goods: [type, y]. Checks the promises of the statement. */
function lit(R, C, goods) {
  if (R < 1 || R > 30 || C < 1 || C > 50 || goods.length < 1 || goods.length > 200) throw new Error('bad R, C or n');
  for (const [t, y] of goods) {
    if (!(t in HEIGHT)) throw new Error(`bad type ${t}`);
    if (!Number.isInteger(y) || y < 0 || y + HEIGHT[t] > R) throw new Error(`${t} at ${y} leaves a warehouse of ${R} rows`);
  }
  return { input: `${R} ${C} ${goods.length}\n${goods.map((g) => g.join(' ')).join('\n')}\n` };
}

/** n goods of the given types (those that are not taller than the warehouse), at random heights. */
function random(R, C, n, types) {
  const usable = types.split('').filter((t) => HEIGHT[t] <= R);
  return lit(R, C, Array.from({ length: n }, () => {
    const t = usable[r.int(0, usable.length - 1)];
    return [t, r.int(0, R - HEIGHT[t])];
  }));
}

const SHAPES = { A: ['#', '#', '#', '#'], B: ['###'], C: ['##', '##'], D: ['..#', '###'], E: ['.#', '##', '##'] };
/** The answer for these goods. shapes and jump allow the same run with a typical mistake built in. */
function simulate(R, C, goods, shapes = SHAPES, jump = false) {
  const used = Array.from({ length: R }, () => Array(C).fill(false));
  let filled = 0, thrown = 0;
  const fits = (shape, top, left) =>
    shape.every((row, i) => [...row].every((ch, j) => ch !== '#' || (left + j >= 0 && left + j < C && top + i < R && !used[top + i][left + j])));
  for (const [t, y] of goods) {
    const shape = shapes[t];
    let left = C - shape[0].length;
    if (!fits(shape, y, left)) {
      thrown++;
      continue;
    }
    if (jump) {
      for (let c = 0; c < left; c++) if (fits(shape, y, c)) { left = c; break; }
    } else while (fits(shape, y, left - 1)) left--;
    shape.forEach((row, i) => [...row].forEach((ch, j) => {
      if (ch === '#') {
        used[y + i][left + j] = true;
        filled++;
      }
    }));
  }
  return `${R * C - filled} ${thrown}`;
}
const MISTAKES = {
  jump: (R, C, goods) => simulate(R, C, goods, SHAPES, true),                                   // goes to the leftmost free place, through whatever is in the way
  D: (R, C, goods) => simulate(R, C, goods, { ...SHAPES, D: ['#..', '###'] }),                   // D mirrored
  E: (R, C, goods) => simulate(R, C, goods, { ...SHAPES, E: ['##', '##', '.#'] }),               // E upside down
  box: (R, C, goods) => simulate(R, C, goods, { ...SHAPES, D: ['###', '###'], E: ['##', '##', '##'] }),   // D and E as full boxes
};
/** Random goods for which every mistake named gives a different answer from the right one. */
function telling(R, C, n, types, mistakes) {
  const usable = types.split('').filter((t) => HEIGHT[t] <= R);
  for (let attempt = 0; attempt < 5000; attempt++) {
    const goods = Array.from({ length: n }, () => {
      const t = usable[r.int(0, usable.length - 1)];
      return [t, r.int(0, R - HEIGHT[t])];
    });
    const right = simulate(R, C, goods);
    if (mistakes.every((m) => MISTAKES[m](R, C, goods) !== right)) return lit(R, C, goods);
  }
  throw new Error(`no telling input for ${R} x ${C}, ${types}`);
}

// Subtask 1: only B.
const s1 = [
  lit(1, 3, [['B', 0]]),                               // fits exactly
  lit(1, 2, [['B', 0]]),                               // wider than the warehouse
  lit(1, 5, [['B', 0], ['B', 0]]),                     // two cells are left: not enough
  lit(1, 6, [['B', 0], ['B', 0], ['B', 0]]),           // the third one is thrown away
  lit(3, 7, [['B', 1], ['B', 1], ['B', 0], ['B', 2], ['B', 1]]),
  random(30, 50, 200, 'B'),
  random(5, 10, 200, 'B'),
  random(30, 3, 200, 'B'),
  random(2, 50, 200, 'B'),
  random(30, 8, 200, 'B'),
  random(7, 4, 30, 'B'),
];

// Subtask 2: A, B and C.
const s2 = [
  lit(4, 1, [['A', 0], ['A', 0]]),
  lit(4, 4, [['C', 0], ['A', 0], ['C', 2], ['B', 3]]),   // A stops at the C; after that nothing gets past A
  lit(4, 3, [['A', 0], ['C', 0], ['C', 2], ['B', 0]]),   // the warehouse is full when B arrives
  telling(5, 6, 6, 'ABC', ['jump']),
  telling(6, 9, 12, 'ABC', ['jump']),
  telling(8, 12, 40, 'ABC', ['jump']),
  telling(30, 50, 200, 'ABC', ['jump']),
  telling(30, 50, 200, 'AAC', ['jump']),
  telling(12, 12, 200, 'ABC', ['jump']),
  telling(4, 50, 200, 'AAC', ['jump']),
  telling(20, 30, 120, 'ABC', ['jump']),
  random(30, 2, 200, 'ABC'),
  random(3, 30, 200, 'ABC'),                           // A is too tall here: only B and C come
];

// Subtask 3.
const s3 = [
  lit(2, 3, [['D', 0]]),
  lit(3, 2, [['E', 0]]),
  lit(3, 6, [['D', 1], ['B', 1], ['B', 0]]),           // the B in row 1 stops at D's raised cell; the one in row 0 reaches the wall
  lit(3, 6, [['E', 0], ['B', 0], ['B', 1]]),           // E's top cell stops the B in row 0, although the corner behind it is empty
  telling(4, 6, 5, 'ABCDE', ['D', 'E']),
  telling(5, 7, 8, 'ABCDE', ['jump', 'D', 'E', 'box']),
  telling(6, 10, 30, 'ABCDE', ['jump', 'D', 'E', 'box']),
  telling(9, 14, 60, 'ABCDE', ['jump', 'D', 'E', 'box']),
  telling(30, 50, 200, 'ABCDE', ['jump', 'D', 'E', 'box']),
  telling(30, 50, 200, 'DE', ['jump', 'D', 'E', 'box']),
  telling(15, 15, 200, 'DDEEB', ['jump', 'D', 'E', 'box']),
  telling(20, 30, 120, 'ABCDE', ['jump', 'D', 'E', 'box']),
  telling(4, 50, 200, 'ABCDE', ['D', 'E', 'box']),
  random(3, 50, 200, 'DE'),
  telling(30, 4, 200, 'ABCDE', ['D', 'E', 'box']),
  telling(8, 8, 25, 'DE', ['D', 'E', 'box']),
];

export default { subtasks: [{ points: 20, tests: s1 }, { points: 40, tests: s2 }, { points: 40, tests: s3 }] };
