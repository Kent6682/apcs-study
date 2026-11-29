import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20181013);

/**
 * The number of black pixels. The answer, or what a typical mistake would print:
 *  chars: counts the characters 1 in the string     side: a black block counts its side, not its area
 *  whole: the blocks never get smaller              three: a 2 is followed by three blocks
 */
function count(text, n, slip = '') {
  if (slip === 'chars') return [...text].filter((ch) => ch === '1').length;
  let pos = 0;
  const go = (size) => {
    const ch = text[pos++];
    if (ch === undefined) return 0;
    if (ch === '0') return 0;
    if (ch === '1') return slip === 'side' ? size : size * size;
    let total = 0;
    for (let k = 0; k < (slip === 'three' ? 3 : 4); k++) total += go(slip === 'whole' ? size : size / 2);
    return total;
  };
  const total = go(n);
  if (slip === '' && pos !== text.length) throw new Error('characters left over');
  return total;
}
/** The expression of a random picture (see gen.h). */
function build(size, force, splitPct, blackPct) {
  const divide = size > 1 && (size > force || r.int(1, 100) <= splitPct);
  if (!divide) return r.int(1, 100) <= blackPct ? '1' : '0';
  const parts = [0, 1, 2, 3].map(() => build(size / 2, force, splitPct, blackPct));
  if (parts[0].length === 1 && parts.every((p) => p === parts[0])) return parts[0];
  return `2${parts.join('')}`;
}
/** sub: 1 (n = 2), 2 (n = 4) or 3. Checks the promises of the statement. */
function lit(text, n, sub = 3) {
  if (![1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024].includes(n)) throw new Error('bad n');
  if ((sub === 1 && n !== 2) || (sub === 2 && n !== 4)) throw new Error('wrong n for the subtask');
  if (!/^[012]+$/.test(text) || text.length >= 1100000) throw new Error('bad string');
  count(text, n);                       // throws when the string does not fit the size
  return { input: `${text}\n${n}\n` };
}
/** A random picture on which every one of the listed mistakes prints something else than the answer. */
function telling(n, force, splitPct, blackPct, slips, sub = 3) {
  for (let tries = 0; tries < 50000; tries++) {
    const text = build(n, force, splitPct, blackPct);
    const right = count(text, n);
    if (slips.every((slip) => count(text, n, slip) !== right)) return lit(text, n, sub);
  }
  throw new Error(`no telling picture for ${n} ${slips}`);
}
const ALL = ['chars', 'side', 'whole', 'three'];

// Subtask 1: n = 2. With one division there are no smaller blocks, so 'side' and 'whole' only show in the plain 1.
const s1 = [
  lit('0', 2, 1),
  lit('1', 2, 1),                       // 4 pixels, one character
  lit('21001', 2, 1),
  lit('20001', 2, 1),
  lit('21110', 2, 1),
  lit('20100', 2, 1),
  lit('21011', 2, 1),
  lit('20111', 2, 1),
];

// Subtask 2: n = 4.
const s2 = [
  lit('0', 4, 2),
  lit('1', 4, 2),                       // 16
  lit('2200101020110', 4, 2),
  lit('212001001', 4, 2),
  lit('21000', 4, 2),                   // one quarter: 4
  lit('20001', 4, 2),
  lit('221000201002001020001', 4, 2),   // one black pixel in every quarter
  telling(4, 2, 100, 50, ALL, 2),
  telling(4, 2, 60, 50, ALL, 2),
  telling(4, 2, 60, 80, ALL, 2),
  telling(4, 2, 30, 30, ALL, 2),
];

// Subtask 3.
const s3 = [
  lit('1', 1),                          // a single pixel
  lit('0', 1),
  lit('1', 8),
  lit('1', 1024),                       // 1048576
  lit('2020020100010', 8),
  telling(8, 2, 70, 50, ALL),
  telling(16, 4, 60, 40, ALL),
  telling(32, 8, 70, 60, ALL),
  telling(64, 8, 60, 50, ALL),
  telling(64, 64, 100, 50, ALL),        // divided all the way down to single pixels
  telling(128, 16, 50, 20, ALL),
  { params: [1, 1024, 2, 65, 50], label: 'n = 1024，分到 2 × 2，字串長度約 105 萬' },
  { params: [2, 1024, 2, 30, 90], label: 'n = 1024，大部分是黑的' },
  { params: [3, 1024, 2, 30, 5], label: 'n = 1024，大部分是白的' },
  { params: [4, 1024, 1024, 75, 50], label: 'n = 1024，每一塊有 75% 的機會再分' },
  { params: [5, 1024, 1024, 40, 50], label: 'n = 1024，大塊居多' },
  { params: [6, 512, 512, 100, 50], label: 'n = 512，一路分到單一像素' },
  { params: [7, 1024, 64, 55, 50], label: 'n = 1024，先分到 64 × 64' },
  { params: [8, 256, 1, 0, 50], label: 'n = 256，一路分到單一像素（隨機黑白）' },
  { params: [9, 1024, 16, 90, 35], label: 'n = 1024，細碎的圖' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 10, tests: s1 }, { points: 20, tests: s2 }, { points: 70, tests: s3 }] };
