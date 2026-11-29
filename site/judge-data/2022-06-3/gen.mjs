import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20220613);

/** mirrors: [x, y, kind]. small: the limits of subtask 1. Checks the promises of the statement. */
function lit(mirrors, small = false) {
  const n = mirrors.length;
  const maxX = small ? 100 : 30000, maxY = small ? 100 : 30000;
  if (n < 1 || n > (small ? 1000 : 250000)) throw new Error(`bad n ${n}`);
  const seen = new Set();
  for (const [x, y, t] of mirrors) {
    if (!Number.isInteger(x) || x < 1 || x > maxX || !Number.isInteger(y) || Math.abs(y) > maxY) throw new Error(`bad point ${x} ${y}`);
    if (t !== 0 && t !== 1) throw new Error('bad kind');
    if (seen.has(`${x},${y}`)) throw new Error(`two mirrors on ${x} ${y}`);
    seen.add(`${x},${y}`);
  }
  return { input: `${n}\n${mirrors.map((m) => m.join(' ')).join('\n')}\n` };
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
/** n mirrors on different random points with 1 <= x <= w, -h <= y <= h. */
function scattered(n, w, h) {
  if (n > w * (2 * h + 1) * 0.9) throw new Error('not enough room for that many mirrors');
  const points = new Set();
  while (points.size < n) points.add(`${r.int(1, w)},${r.int(-h, h)}`);
  return shuffle([...points].map((p) => [...p.split(',').map(Number), r.int(0, 1)]));
}
/** A mirror on every point with 1 <= x <= w and -h <= y < h; slash: share of "/". */
function block(w, h, slash = 0.5) {
  const out = [];
  for (let x = 1; x <= w; x++) for (let y = -h; y < h; y++) out.push([x, y, r.next() < slash ? 0 : 1]);
  return shuffle(out);
}
/** The beam goes right along a row, steps one row up (or down), comes back, and so on. */
function zigzag(rows, right, up) {
  const toNext = up > 0 ? 0 : 1, back = 1 - toNext;
  const out = [];
  for (let i = 0; i < rows; i++) {
    const kind = i % 2 === 0 ? toNext : back;
    out.push([right, up * i, kind]);
    if (i > 0) out.push([1, up * i, kind]);
  }
  return shuffle(out);
}

const S = (m) => lit(m, true);

// Subtask 1: n <= 1000, x <= 100, |y| <= 100.
const s1 = [
  S([[1, 0, 0]]),                           // one mirror: up and away
  S([[5, 0, 1]]),                           // one mirror: down and away
  S([[5, 1, 0], [5, -1, 1]]),               // nothing on the beam's row
  S([[3, 0, 0], [7, 0, 1]]),                // the second mirror on the row is never reached
  S([[4, 0, 0], [4, 3, 1], [2, 3, 1], [2, 5, 0], [9, 5, 0]]),          // up, left, up, right, up
  S([[4, 0, 1], [4, -3, 0], [2, -3, 0], [2, -5, 1], [9, -5, 1]]),      // the same below the axis
  S([[6, 0, 0], [6, 2, 0], [8, 2, 1], [8, 0, 0]]),                     // round a square and back onto the first mirror from the other side: 5
  S(zigzag(100, 100, 1)),
  S(zigzag(101, 100, -1)),
  S(zigzag(51, 37, 1)),
  S(block(10, 50)),
  S(block(20, 25)),
  S(block(31, 16, 0.8)),
  S(block(25, 20, 0.2)),
  S(scattered(1000, 100, 100)),
  S(scattered(1000, 40, 15)),
  S(scattered(1000, 100, 6)),
  S(scattered(150, 12, 8)),
];

// Subtask 2.
const s2 = [
  lit([[30000, 0, 0], [30000, 30000, 1], [1, 30000, 1]]),              // to the far corners
  lit([[30000, 0, 1], [30000, -30000, 0], [1, -30000, 0]]),
  { params: [1, 1, 0, 500, 250, 500], label: '500 × 500 的範圍擺滿鏡子' },
  { params: [2, 1, 0, 500, 250, 800], label: '擺滿鏡子，大多是 /' },
  { params: [3, 1, 0, 250, 500, 300], label: '250 × 1000 的範圍擺滿鏡子' },
  { params: [4, 2, 250000, 0, 0, 30001], label: '光線在 x = 1 和 x = 30000 之間來回三萬次（往上）' },
  { params: [5, 3, 250000, 0, 0, 30001], label: '光線在 x = 1 和 x = 30000 之間來回三萬次（往下）' },
  { params: [6, 0, 250000, 2000, 300, 0], label: '25 萬面鏡子隨機散在 2000 × 601 的範圍' },
  { params: [7, 2, 250000, 0, 0, 22000], label: '來回兩萬兩千次（往上）' },
  { params: [8, 0, 250000, 30000, 2000, 0], label: '25 萬面鏡子隨機散在 30000 × 4001 的範圍' },
  { params: [9, 3, 100000, 0, 0, 16000], label: '來回一萬六千次（往下），n = 100000' },
  { params: [15, 2, 60000, 0, 0, 27000], label: '來回兩萬七千次，n = 60000' },
  { params: [10, 2, 200000, 0, 0, 12000], label: '來回一萬兩千次，其他鏡子都碰不到' },
  { params: [12, 4, 250000, 0, 0, 30000], label: '鏡子一階一階往右上排，光線每一格都轉彎，共六萬次' },
  { params: [13, 5, 250000, 0, 0, 30000], label: '鏡子一階一階往右下排，共六萬次反射' },
  { params: [14, 4, 100000, 0, 0, 29999], label: '階梯狀，n = 100000' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 80, tests: s2 }] };
