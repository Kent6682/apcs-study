import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20190212);

/** The longest and the shortest red run of a ribbon (0 and 0 without red). */
function runs(cells) {
  let longest = 0, shortest = 0;
  for (let i = 0; i < cells.length;) {
    if (cells[i] === 0) { i++; continue; }
    let j = i;
    while (j < cells.length && cells[j] === 1) j++;
    longest = Math.max(longest, j - i);
    shortest = shortest === 0 ? j - i : Math.min(shortest, j - i);
    i = j;
  }
  return [longest, shortest];
}
/**
 * The two sums. The answer, or what a typical mistake would print:
 *  noStart: the ribbon before the first painting is left out      zeroBased: the positions are taken to start at 0
 *  white: a ribbon with white cells counts 0 as its shortest run   last: only the last ribbon is looked at
 *  grow: the shortest run is looked for from the last answer upwards, as if it could never get shorter
 */
function sums(cells, paint, slip = '') {
  const now = [...cells];
  let a = 0, b = 0, keep = 0;
  const add = () => {
    let [longest, shortest] = runs(now);
    if (slip === 'grow') {
      const lengths = [];
      for (let i = 0; i < now.length;) { if (now[i] === 0) { i++; continue; } let j = i; while (j < now.length && now[j] === 1) j++; lengths.push(j - i); i = j; }
      const fit = lengths.filter((len) => len >= (keep > 0 ? keep : 1));
      shortest = fit.length > 0 ? Math.min(...fit) : 0;
      keep = shortest;
    }
    a += longest;
    b += slip === 'white' && now.includes(0) ? 0 : shortest;
  };
  if (slip !== 'noStart' && slip !== 'last') add();
  paint.forEach((p, i) => {
    now[slip === 'zeroBased' ? Math.min(p, now.length - 1) : p - 1] = 1;
    if (slip !== 'last' || i === paint.length - 1) add();
  });
  if (slip === 'last' && paint.length === 0) add();
  return `${a} ${b}`;
}
/** cap: the largest n allowed (100 or 5000). Checks the promises of the statement. */
function lit(cells, paint, cap = 100) {
  const n = cells.length, k = paint.length;
  if (n < 1 || n > cap || k > n || k > 20000) throw new Error('bad n or k');
  if (cells.some((v) => v !== 0 && v !== 1)) throw new Error('bad colour');
  if (new Set(paint).size !== k || paint.some((p) => !Number.isInteger(p) || p < 1 || p > n || cells[p - 1] !== 0)) throw new Error('bad position');
  return { input: `${n} ${k}\n${cells.join(' ')}\n${paint.join(' ')}\n` };
}
/** A random ribbon (`red` per cent red) and k random white cells to paint. */
function random(n, red, k) {
  const cells = Array.from({ length: n }, () => (r.int(1, 100) <= red ? 1 : 0));
  const white = cells.map((v, i) => (v === 0 ? i + 1 : 0)).filter((p) => p > 0);
  for (let i = white.length - 1; i > 0; i--) { const j = r.int(0, i); [white[i], white[j]] = [white[j], white[i]]; }
  return [cells, white.slice(0, k)];
}
/** A random ribbon on which every one of the listed mistakes prints something else than the answer. */
function telling(n, red, k, slips, cap = 100) {
  for (let tries = 0; tries < 20000; tries++) {
    const [cells, paint] = random(n, red, k);
    const right = sums(cells, paint);
    if (slips.every((slip) => sums(cells, paint, slip) !== right)) return lit(cells, paint, cap);
  }
  throw new Error(`no telling ribbon for ${n} ${slips}`);
}
const ALL = ['noStart', 'zeroBased', 'white', 'last'];

// Subtask 1: n <= 100.
const s1 = [
  lit([1], []),
  lit([0], []),                                    // no red at all: 0 and 0
  lit([1, 0, 1, 0, 1], [2]),
  lit([0, 0, 0, 0], [2, 4]),
  lit([0, 1, 1, 0, 0, 1, 0, 1, 0], [5, 1, 7]),
  lit([1, 1, 0, 1, 1, 0, 1, 1], [3, 6]),           // joins at both sides
  lit([0, 0, 0, 0, 0, 0], [6, 5, 4, 3, 2, 1]),     // one run grows from the right end
  lit([0, 1, 0, 1, 0, 1, 0], [1, 7, 3, 5]),        // the two ends, then the gaps
  telling(12, 40, 6, ALL),
  telling(30, 50, 12, ALL),
  telling(100, 30, 60, ALL),
  telling(100, 60, 40, ALL),
  telling(100, 5, 95, ALL),
  telling(100, 80, 10, ALL),
  telling(14, 75, 4, ['grow']),                    // a run of 1 appears while the others are longer
  telling(30, 80, 6, ['grow']),
  telling(60, 85, 9, ['grow', 'noStart']),
];

// Subtask 2: n <= 5000.
const s2 = [
  telling(5000, 50, 2500, ALL, 5000),
  telling(5000, 10, 4000, ALL, 5000),
  telling(5000, 90, 400, ALL, 5000),
  { params: [1, 5000, 5000, 1, 0], label: 'n = 5000，全白，由左到右染成一整段' },
  { params: [2, 5000, 2500, 2, 0], label: 'n = 5000，紅白相間，把白的全部染紅' },
  { params: [3, 5000, 5000, 4, 0], label: 'n = 5000，全白，隨機順序全部染紅' },
  { params: [4, 5000, 5000, 3, 99], label: 'n = 5000，長度 99 的區段兩兩接起來' },
  { params: [5, 4999, 1, 0, 50], label: 'n = 4999，只染一格' },
  { params: [6, 5000, 5000, 5, 20], label: 'n = 5000，長區段之間先冒出長度 1 的新區段' },
];

// Subtask 3.
const s3 = [
  { params: [11, 100000, 20000, 0, 50], label: 'n = 100000，k = 20000，隨機' },
  { params: [13, 100000, 20000, 0, 80], label: 'n = 100000，紅色很多' },
  { params: [14, 100000, 20000, 1, 0], label: 'n = 100000，全白，由左到右染（區段長到一萬）' },
  { params: [15, 100000, 20000, 2, 0], label: 'n = 100000，紅白相間' },
  { params: [16, 100000, 20000, 4, 0], label: 'n = 100000，全白，隨機染兩萬格' },
  { params: [17, 100000, 20000, 3, 4999], label: 'n = 100000，長度 4999 的區段兩兩接起來' },
  { params: [18, 100000, 20000, 3, 40], label: 'n = 100000，長度 40 的區段兩兩接起來' },
  { params: [19, 100000, 0, 0, 60], label: 'n = 100000，k = 0' },
  { params: [20, 100000, 20000, 0, 99], label: 'n = 100000，幾乎全紅，白格全部染完' },
  { params: [21, 100000, 20000, 5, 7], label: 'n = 100000，長區段之間先冒出長度 1 的新區段' },
  { params: [22, 100000, 20000, 5, 300], label: 'n = 100000，長度 300 的區段，中間的白格由內往外染' },
  { params: [23, 100000, 20000, 5, 2], label: 'n = 100000，長度 2 的區段，中間的白格由內往外染' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 30, tests: s1 }, { points: 30, tests: s2 }, { points: 40, tests: s3 }] };
