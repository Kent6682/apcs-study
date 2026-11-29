import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20200714);

/**
 * rows: [i, j, s]. limit 1: no @ and j < i for every virus but the first; limit 2: j < i.
 * Checks the promises of the statement, including that the links form one tree.
 */
function lit(rows, limit = 3) {
  const n = rows.length, m = rows[0][2].length;
  if (n < 1 || n > 1000 || m < 1 || m > 80) throw new Error('bad n or m');
  const parent = Array(n + 1).fill(0);
  let root = 0;
  for (const [i, j, s] of rows) {
    if (!Number.isInteger(i) || i < 1 || i > n || parent[i] !== 0) throw new Error(`bad or repeated virus ${i}`);
    if (!Number.isInteger(j) || j < 1 || j > n) throw new Error(`bad source ${j}`);
    if (s.length !== m || !/^[AUCG@]+$/.test(s)) throw new Error(`bad sequence ${s}`);
    parent[i] = j;
    if (i === j) {
      if (root) throw new Error('two roots');
      root = i;
    } else if (limit < 3 && j > i) throw new Error('j < i is promised here');
    if (limit === 1 && s.includes('@')) throw new Error('no @ in subtask 1');
  }
  if (!root) throw new Error('no root');
  for (let v = 1; v <= n; v++) {
    let at = v, steps = 0;
    while (at !== root && steps <= n) {
      at = parent[at];
      steps++;
    }
    if (at !== root) throw new Error(`virus ${v} does not descend from the root`);
  }
  return { input: `${n} ${m}\n${rows.map((x) => x.join(' ')).join('\n')}\n` };
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const LETTERS = 'AUCG';

/**
 * A random family tree of n viruses with sequences of length m.
 * shape: 'random' (any earlier virus is the source), 'chain' (the one just before),
 *        'star' (all from the first), 'bushy' (one of the last few).
 * change: chance that a letter differs from the source's; unknown: chance of @.
 * renumber: give the viruses random numbers and write the lines in random order (subtask 3 only).
 */
function tree(n, m, shape, change, unknown, renumber) {
  const parent = [0, 1];
  const seq = ['', Array.from({ length: m }, () => LETTERS[r.int(0, 3)]).join('')];
  for (let v = 2; v <= n; v++) {
    let p;
    if (shape === 'chain') p = v - 1;
    else if (shape === 'star') p = 1;
    else if (shape === 'bushy') p = r.int(Math.max(1, v - 5), v - 1);
    else p = r.int(1, v - 1);
    parent.push(p);
    seq.push(seq[p].split('').map((ch) => (r.next() < change ? LETTERS[r.int(0, 3)] : ch)).join(''));
  }
  const name = Array.from({ length: n + 1 }, (_, i) => i);
  if (renumber) {
    const fresh = shuffle(Array.from({ length: n }, (_, i) => i + 1));
    for (let v = 1; v <= n; v++) name[v] = fresh[v - 1];
  }
  const rows = [];
  for (let v = 1; v <= n; v++) {
    const hidden = seq[v].split('').map((ch) => (r.next() < unknown ? '@' : ch)).join('');
    rows.push([name[v], name[parent[v]], hidden]);
  }
  return renumber ? shuffle(rows) : rows;
}
const A = (rows) => lit(rows, 1);
const B = (rows) => lit(rows, 2);

// Subtask 1: nothing is unknown, and every source has a smaller number.
const s1 = [
  A([[1, 1, 'A']]),                                      // one virus: nothing to compare
  A([[1, 1, 'AUCG'], [2, 1, 'AUCG']]),
  A([[1, 1, 'AUCG'], [2, 1, 'GCUA']]),
  A([[1, 1, 'AA'], [2, 1, 'AU'], [3, 1, 'UA'], [4, 2, 'UU']]),
  A(tree(60, 12, 'random', 0.2, 0, false)),
  A(tree(37, 5, 'random', 0.3, 0, false)),
  { params: [1, 1000, 80, 0, 100, 0, 0], label: 'n = 1000，m = 80，隨機的族譜' },
  { params: [2, 1000, 80, 1, 50, 0, 0], label: 'n = 1000，m = 80，一脈單傳' },
  { params: [3, 1000, 80, 2, 300, 0, 0], label: 'n = 1000，m = 80，全部都從同一種演化來' },
  { params: [4, 1000, 80, 0, 1000, 0, 0], label: 'n = 1000，m = 80，序列完全隨機' },
  { params: [5, 1000, 1, 3, 500, 0, 0], label: 'n = 1000，m = 1' },
];

// Subtask 2: every source has a smaller number.
const s2 = [
  B([[1, 1, '@']]),
  B([[1, 1, '@@'], [2, 1, 'AU']]),                       // the root simply copies its only descendant
  B([[1, 1, 'A'], [2, 1, '@'], [3, 2, 'G']]),            // one step has to change, wherever it is put
  B([[1, 1, '@'], [2, 1, 'A'], [3, 1, 'A'], [4, 1, 'G']]),   // go with the majority
  B([[1, 1, '@'], [2, 1, 'A'], [3, 1, 'U'], [4, 1, 'C'], [5, 1, 'G']]),   // any letter: three of the four differ
  B([[1, 1, 'A'], [2, 1, '@'], [3, 2, 'G'], [4, 2, 'G'], [5, 2, 'G']]),   // better to differ from the source once than from three descendants
  B(tree(60, 12, 'bushy', 0.4, 0.4, false)),
  { params: [11, 1000, 80, 0, 100, 300, 0], label: 'n = 1000，m = 80，三成看不清楚' },
  { params: [12, 1000, 80, 1, 100, 500, 0], label: 'n = 1000，一脈單傳，一半看不清楚' },
  { params: [13, 1000, 80, 2, 500, 300, 0], label: 'n = 1000，全部都從同一種演化來' },
  { params: [14, 1000, 80, 3, 200, 700, 0], label: 'n = 1000，七成看不清楚' },
  { params: [15, 1000, 80, 0, 1000, 500, 0], label: 'n = 1000，序列完全隨機，一半看不清楚' },
  { params: [16, 1000, 80, 0, 300, 1000, 0], label: 'n = 1000，全部都看不清楚' },
  { params: [17, 1000, 80, 0, 200, 950, 0], label: 'n = 1000，幾乎都看不清楚' },
];

// Subtask 3: any numbering, lines in any order.
const s3 = [
  lit([[2, 2, 'A@'], [1, 2, '@G']]),
  lit([[3, 3, '@'], [1, 3, 'A'], [2, 3, 'A'], [4, 3, 'G'], [5, 4, '@']]),
  lit([[4, 2, 'C'], [2, 3, '@'], [3, 3, 'A'], [1, 2, 'C']]),      // the root is 3; its child 2 has two C descendants
  lit(tree(60, 12, 'random', 0.3, 0.4, true)),
  { params: [21, 1000, 80, 0, 100, 300, 1], label: 'n = 1000，m = 80，編號打亂' },
  { params: [22, 1000, 80, 1, 100, 500, 1], label: 'n = 1000，一脈單傳，編號打亂' },
  { params: [23, 1000, 80, 2, 500, 300, 1], label: 'n = 1000，全部都從同一種演化來，編號打亂' },
  { params: [24, 1000, 80, 3, 200, 700, 1], label: 'n = 1000，七成看不清楚，編號打亂' },
  { params: [25, 1000, 80, 0, 1000, 500, 1], label: 'n = 1000，序列完全隨機，編號打亂' },
  { params: [26, 1000, 80, 1, 500, 200, 1], label: 'n = 1000，一脈單傳，變化很大' },
  { params: [27, 999, 79, 0, 250, 600, 1], label: 'n = 999，m = 79' },
  { params: [28, 1000, 80, 3, 50, 900, 1], label: 'n = 1000，九成看不清楚' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 40, tests: s2 }, { points: 40, tests: s3 }] };
