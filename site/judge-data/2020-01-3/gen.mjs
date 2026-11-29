import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20200113);

/** small: N <= 10. Checks the promises of the statement. */
function lit(L, c, h, small = true) {
  const n = c.length;
  if (n < 1 || n > (small ? 10 : 1000) || h.length !== n) throw new Error('bad N');
  if (!Number.isInteger(L) || L < 1 || L > 1000000000) throw new Error('bad L');
  if (c.some((v, i) => !Number.isInteger(v) || v < 1 || v > L || (i > 0 && v <= c[i - 1]))) throw new Error(`bad positions ${c}`);
  if (h.some((v) => !Number.isInteger(v) || v < 1 || v > 1000000000)) throw new Error('bad height');
  return { input: `${n} ${L}\n${c.join(' ')}\n${h.join(' ')}\n` };
}
/**
 * Cuts round after round. The answer, or what a typical mistake would print:
 *  strict: a tree on the end point counts as hit     open: the edges of the field are forgotten
 *  once: only looks at the trees as they stand at the beginning
 */
function cut(L, c, h, slip = '') {
  const n = c.length, gone = Array(n).fill(false);
  let count = 0, tallest = 0;
  for (let again = true; again;) {
    again = false;
    const fall = [];
    for (let i = 0; i < n; i++) {
      if (gone[i]) continue;
      let left = slip === 'open' ? -Infinity : 0, right = slip === 'open' ? Infinity : L;
      for (let j = i - 1; j >= 0; j--) if (!gone[j]) { left = c[j]; break; }
      for (let j = i + 1; j < n; j++) if (!gone[j]) { right = c[j]; break; }
      const ok = slip === 'strict'
        ? c[i] - h[i] > left || c[i] + h[i] < right || (left === 0 && c[i] - h[i] === 0) || (right === L && c[i] + h[i] === L)
        : c[i] - h[i] >= left || c[i] + h[i] <= right;
      if (ok) fall.push(i);
    }
    for (const i of fall) { gone[i] = true; count++; tallest = Math.max(tallest, h[i]); }
    if (fall.length > 0 && slip !== 'once') again = true;
  }
  return `${count} ${tallest}`;
}
/** A random small field on which every one of the listed mistakes prints something else than the answer. */
function telling(n, maxGap, maxH, slips) {
  for (let tries = 0; tries < 100000; tries++) {
    const c = []; let at = 0;
    for (let i = 0; i < n; i++) { at += r.int(1, maxGap); c.push(at); }
    const L = at + r.int(0, maxGap);
    const h = c.map(() => r.int(1, maxH));
    const right = cut(L, c, h);
    if (slips.every((slip) => cut(L, c, h, slip) !== right)) return lit(L, c, h);
  }
  throw new Error(`no telling field for ${n} ${slips}`);
}

// Subtask 1: N <= 10.
const s1 = [
  lit(10, [5], [5]),                              // falls to either side, exactly to the edge
  lit(10, [5], [6]),                              // too tall for both sides
  lit(10, [8], [5]),                              // only to the left
  lit(10, [3], [7]),                              // only to the right, exactly to the edge
  lit(9, [9], [1]),                               // a tree on the right edge
  lit(12, [4, 8], [4, 4]),                        // both can fall outwards, and inwards up to the other tree
  lit(12, [4, 8], [5, 5]),                        // each is in the way of the other
  lit(20, [5, 10, 15], [6, 5, 6]),                // the middle one first, then the others
  lit(30, [10, 12, 14, 16, 18], [11, 11, 11, 11, 12]),    // from the right, one after the other
  lit(30, [12, 14, 16, 18, 20], [12, 11, 11, 11, 11]),    // from the left, one after the other
  telling(10, 4, 9, ['strict', 'open', 'once']),
  telling(10, 6, 14, ['strict', 'open', 'once']),
  telling(10, 3, 6, ['strict', 'open', 'once']),
  telling(9, 9, 20, ['strict', 'open', 'once']),
  telling(10, 5, 8, ['strict', 'once']),
  telling(10, 100000000, 250000000, ['open', 'once']),
  telling(7, 5, 10, ['strict', 'open', 'once']),
];

// Subtask 2: N <= 1000.
const s2 = [
  { params: [1, 1000, 0, 5], label: 'N = 1000，隨機' },
  { params: [2, 1000, 0, 1000000], label: 'N = 1000，隨機，座標很大' },
  { params: [3, 1000, 1, 7], label: 'N = 1000，要從最右邊一棵一棵砍回來' },
  { params: [4, 1000, 2, 7], label: 'N = 1000，要從最左邊一棵一棵砍過去' },
  { params: [5, 1000, 3, 500000], label: 'N = 1000，左半從左邊砍、右半從右邊砍' },
  { params: [6, 1000, 4, 9], label: 'N = 1000，好幾段，中間夾著砍不掉的大樹' },
  { params: [7, 1000, 5, 1000], label: 'N = 1000，一棵都不能砍' },
  { params: [8, 1000, 7, 3], label: 'N = 1000，每棵都只能往右倒' },
  { params: [9, 1000, 10, 7], label: 'N = 1000，很多樹倒下剛好碰到旁邊的樹' },
];

// Subtask 3.
const s3 = [
  { params: [11, 100000, 10, 9000], label: 'N = 100000，很多樹倒下剛好碰到旁邊的樹或邊界' },
  { params: [12, 100000, 9, 2000], label: 'N = 100000，左半只能往右倒、右半只能往左倒' },
  { params: [13, 100000, 1, 4000], label: 'N = 100000，要從最右邊一棵一棵砍回來' },
  { params: [14, 100000, 2, 4000], label: 'N = 100000，要從最左邊一棵一棵砍過去' },
  { params: [15, 100000, 3, 4000], label: 'N = 100000，左半從左邊砍、右半從右邊砍' },
  { params: [16, 100000, 4, 2000], label: 'N = 100000，好幾段，中間夾著砍不掉的大樹' },
  { params: [17, 100000, 4, 3], label: 'N = 100000，好幾段，樹很密' },
  { params: [18, 100000, 5, 5000], label: 'N = 100000，一棵都不能砍' },
  { params: [19, 100000, 7, 4000], label: 'N = 100000，每棵都只能往右倒' },
  { params: [20, 99999, 8, 2], label: 'N = 99999，每棵都只能往左倒，樹很密' },
  { params: [21, 100000, 7, 2], label: 'N = 100000，每棵都只能往右倒，樹很密' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 40, tests: s2 }, { points: 40, tests: s3 }] };
