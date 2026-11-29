import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20200114);

/**
 * boxes: the weights of boxes n .. 2n - 1; lines: [p, s, t] for every switch.
 * sub: 1 (n <= 10, s = 2p, t = 2p + 1, empty boxes), 2 (n <= 1000, s = 2p, t = 2p + 1) or 3.
 * Checks the promises of the statement.
 */
function lit(boxes, goods, lines, sub = 3) {
  const n = boxes.length, m = goods.length;
  if (n < 2 || n > (sub === 1 ? 10 : 1000) || m < 1 || m > 100) throw new Error('bad n or m');
  if (boxes.some((v) => !Number.isInteger(v) || v < 0) || goods.some((v) => !Number.isInteger(v) || v < 1)) throw new Error('bad weight');
  if (boxes.reduce((x, y) => x + y, 0) + goods.reduce((x, y) => x + y, 0) > 1000000000) throw new Error('too heavy');
  if (sub === 1 && boxes.some((v) => v !== 0)) throw new Error('subtask 1 starts with empty boxes');
  if (lines.length !== n - 1) throw new Error('bad number of lines');
  const lc = Array(n).fill(0), rc = Array(n).fill(0), fed = Array(2 * n).fill(0);
  for (const [p, s, t] of lines) {
    if (p < 1 || p >= n || lc[p] !== 0) throw new Error(`bad switch ${p}`);
    if (sub <= 2 && (s !== 2 * p || t !== 2 * p + 1)) throw new Error('subtasks 1 and 2 use 2p and 2p + 1');
    for (const v of [s, t]) { if (v < 2 || v >= 2 * n) throw new Error(`bad outlet ${v}`); fed[v]++; }
    lc[p] = s; rc[p] = t;
  }
  for (let v = 2; v < 2 * n; v++) if (fed[v] !== 1) throw new Error(`device ${v} is fed ${fed[v]} times`);
  let seen = 0;
  for (const todo = [1]; todo.length > 0;) { const v = todo.pop(); seen++; if (v < n) todo.push(lc[v], rc[v]); }
  if (seen !== 2 * n - 1) throw new Error('not every device is reached from switch 1');
  return { input: `${n} ${m}\n${boxes.join(' ')}\n${goods.join(' ')}\n${lines.map((l) => l.join(' ')).join('\n')}\n` };
}
/**
 * Where the goods end up. The answer, or what a typical mistake would print:
 *  right: equal weights go to the right       stale: the weights are never updated
 *  bottomup: adds up from switch n - 1 down to 1, as if outlets always led to larger numbers
 *  inorder: takes the i-th line for switch i
 */
function route(boxes, goods, lines, slip = '') {
  const n = boxes.length;
  const lc = Array(n).fill(0), rc = Array(n).fill(0), w = Array(2 * n).fill(0);
  boxes.forEach((v, i) => { w[n + i] = v; });
  lines.forEach(([p, s, t], i) => { const at = slip === 'inorder' ? i + 1 : p; lc[at] = s; rc[at] = t; });
  try {
    if (slip === 'bottomup') for (let p = n - 1; p >= 1; p--) w[p] = w[lc[p]] + w[rc[p]];
    else { const total = (v) => (v >= n ? w[v] : (w[v] = total(lc[v]) + total(rc[v]))); total(1); }
  } catch { return 'crash'; }
  const out = [];
  for (const g of goods) {
    let v = 1;
    for (let steps = 0; v < n; steps++) {
      if (steps > 2 * n) return 'loop';
      if (slip !== 'stale') w[v] += g;
      const goLeft = slip === 'right' ? w[lc[v]] < w[rc[v]] : w[lc[v]] <= w[rc[v]];
      v = goLeft ? lc[v] : rc[v];
    }
    if (slip !== 'stale') w[v] += g;
    out.push(v);
  }
  return out.join(' ');
}
const arr = (n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));
function mix(a, from) {
  for (let i = a.length - 1; i > from; i--) { const j = r.int(from, i); [a[i], a[j]] = [a[j], a[i]]; }
}
/** Switch p leads to 2p and 2p + 1. */
const heap = (n) => Array.from({ length: n - 1 }, (_, i) => [i + 1, 2 * i + 2, 2 * i + 3]);
/** A tree grown one switch at a time (see gen.h). shape: random, left, right, zigzag or wander. */
function tree(n, shape, shuffle = true) {
  const inner = n - 1, kid = Array.from({ length: inner }, () => [null, null]);
  const slots = [[0, 0], [0, 1]];
  let lastLeft = 0, lastRight = 1;
  for (let v = 1; v < inner; v++) {
    const j = shape === 'random' ? r.int(0, slots.length - 1)
      : shape === 'left' ? lastLeft
      : shape === 'right' ? lastRight
      : shape === 'zigzag' ? (v % 2 === 1 ? lastLeft : lastRight)
      : (r.int(0, 1) === 1 ? lastLeft : lastRight);
    kid[slots[j][0]][slots[j][1]] = { inner: v };
    slots[j] = [v, 0]; lastLeft = j;
    slots.push([v, 1]); lastRight = slots.length - 1;
  }
  const name = Array.from({ length: inner }, (_, v) => v + 1);
  const boxName = Array.from({ length: n }, (_, i) => n + i);
  const order = name.map((_, v) => v);
  if (shuffle) { mix(name, 1); mix(boxName, 0); mix(order, 0); }
  slots.forEach(([v, side], i) => { kid[v][side] = { box: boxName[i] }; });
  const label = (k) => (k.box !== undefined ? k.box : name[k.inner]);
  return order.map((v) => [name[v], label(kid[v][0]), label(kid[v][1])]);
}
/** A random input on which every one of the listed mistakes prints something else than the answer. */
function telling(n, m, makeLines, maxBox, maxGood, slips, sub = 3) {
  for (let tries = 0; tries < 20000; tries++) {
    const boxes = arr(n, 0, maxBox), goods = arr(m, 1, maxGood), lines = makeLines();
    const right = route(boxes, goods, lines);
    if (slips.every((slip) => route(boxes, goods, lines, slip) !== right)) return lit(boxes, goods, lines, sub);
  }
  throw new Error(`no telling input for ${n} ${m} ${slips}`);
}
const BASIC = ['right', 'stale'];
const ALL = ['right', 'stale', 'bottomup', 'inorder'];

// Subtask 1: n <= 10, switch p leads to 2p and 2p + 1, the boxes start empty.
const s1 = [
  lit([0, 0], [7], heap(2), 1),                           // one switch: left
  lit([0, 0], [3, 1, 1, 1, 5], heap(2), 1),               // box 2, then box 3 three times, then equal again: box 2
  lit([0, 0, 0], [1, 1, 1, 1, 1, 1], heap(3), 1),
  lit([0, 0, 0, 0], [5, 3, 4, 2, 1], heap(4), 1),
  lit(Array(8).fill(0), Array(16).fill(1), heap(8), 1),   // a full tree: every box twice
  lit(Array(10).fill(0), Array(100).fill(1), heap(10), 1),
  telling(5, 12, () => heap(5), 0, 9, BASIC, 1),
  telling(7, 20, () => heap(7), 0, 5, BASIC, 1),
  telling(10, 30, () => heap(10), 0, 100, BASIC, 1),
  telling(10, 100, () => heap(10), 0, 3, BASIC, 1),
  telling(9, 100, () => heap(9), 0, 10000000, BASIC, 1),
];

// Subtask 2: n <= 1000, switch p leads to 2p and 2p + 1.
const s2 = [
  lit([4, 4], [1, 1, 1], heap(2), 2),
  lit([5, 0, 5, 0], [2, 2, 2, 2], heap(4), 2),
  telling(6, 20, () => heap(6), 9, 9, BASIC, 2),
  telling(13, 40, () => heap(13), 3, 3, BASIC, 2),
  { params: [1, 1000, 100, 0, 1000, 1000, 0], label: 'n = 1000，m = 100，隨機' },
  { params: [2, 1000, 100, 0, 2, 2, 0], label: 'n = 1000，重量都很小（常常一樣重）' },
  { params: [3, 1000, 100, 0, 0, 1, 0], label: 'n = 1000，貨箱都是空的，貨物都重 1' },
  { params: [4, 1000, 100, 0, 900000, 1000000, 0], label: 'n = 1000，重量很大' },
  { params: [5, 999, 100, 0, 50, 2000, 0], label: 'n = 999' },
  { params: [6, 512, 100, 0, 1, 1, 0], label: 'n = 512' },
];

// Subtask 3.
const s3 = [
  lit([3, 1, 4, 2], [5, 3, 2], [[3, 7, 2], [1, 3, 6], [2, 5, 4]]),
  telling(5, 10, () => tree(5, 'random'), 5, 5, ALL),
  telling(8, 20, () => tree(8, 'random'), 9, 9, ALL),
  telling(10, 30, () => tree(10, 'wander'), 3, 3, ALL),
  telling(12, 40, () => tree(12, 'left'), 2, 4, ALL),
  telling(12, 40, () => tree(12, 'right'), 4, 2, ALL),
  telling(30, 100, () => tree(30, 'random'), 20, 30, ALL),
  { params: [11, 100000, 100, 1, 5000, 5000000, 1], label: 'n = 100000，隨機的樹' },
  { params: [12, 100000, 100, 1, 2, 3, 1], label: 'n = 100000，隨機的樹，重量很小' },
  { params: [13, 100000, 100, 2, 0, 5000000, 1], label: 'n = 100000，一長串往左，貨箱都是空的' },
  { params: [14, 100000, 100, 2, 0, 1, 0], label: 'n = 100000，一長串往左，照順序編號' },
  { params: [15, 100000, 100, 3, 3, 100, 1], label: 'n = 100000，一長串往右' },
  { params: [16, 100000, 100, 4, 5000, 5000000, 1], label: 'n = 100000，左右交錯的一長串' },
  { params: [17, 100000, 100, 5, 10, 1000, 1], label: 'n = 100000，隨機轉彎的一長串' },
  { params: [18, 100000, 100, 0, 5000, 5000000, 0], label: 'n = 100000，p 接 2p 和 2p + 1' },
  { params: [19, 99999, 100, 1, 0, 1, 1], label: 'n = 99999，貨箱都是空的，貨物都重 1' },
  { params: [20, 2, 100, 1, 200000000, 5000000, 1], label: 'n = 2，m = 100' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 30, tests: s2 }, { points: 50, tests: s3 }] };
