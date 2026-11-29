import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20230613);

/**
 * Checks the grammar and returns how many T commands the string becomes when
 * every loop is written out, and how deep the loops nest.
 */
function measure(s) {
  const stack = [{ count: 0 }];
  let i = 0, depth = 0;
  while (i < s.length) {
    if (s[i] === 'T') {
      if (!/^[1-9][0-9]$/.test(s.slice(i + 1, i + 3))) throw new Error(`bad T at ${i}`);
      stack[stack.length - 1].count += 1;
      i += 3;
    } else if (s[i] === 'L') {
      if (!/^[1-9]$/.test(s[i + 1] ?? '')) throw new Error(`bad L at ${i}`);
      stack.push({ count: 0, times: Number(s[i + 1]) });
      depth = Math.max(depth, stack.length - 1);
      i += 2;
    } else if (s[i] === 'E') {
      if (stack.length < 2) throw new Error(`E without L at ${i}`);
      const loop = stack.pop();
      if (loop.count === 0) throw new Error('a loop without a T');
      stack[stack.length - 1].count += loop.count * loop.times;
      i += 1;
    } else throw new Error(`bad character at ${i}`);
  }
  if (stack.length !== 1) throw new Error('a loop is not closed');
  return { expanded: stack[0].count, depth };
}

/** limit: 1 = no loops and at most 50 long, 2 = at most 10^4 long and 3 * 10^4 T commands written out. */
function lit(s, limit = 3) {
  const { expanded, depth } = measure(s);
  if (s.length < 3 || s.length > 100000) throw new Error('bad length');
  if (limit === 1 && (depth > 0 || s.length > 50)) throw new Error('not a subtask 1 test');
  if (limit === 2 && (s.length > 10000 || expanded > 30000)) throw new Error(`not a subtask 2 test: ${s.length}, ${expanded}`);
  return { input: `${s}\n` };
}

const T = (v) => `T${v}`;
const far = () => (r.int(0, 1) ? 10 : 99);
const plain = (count, pos = () => r.int(10, 99)) => Array.from({ length: count }, () => T(pos())).join('');

/**
 * The same builder as gen.h, with a cap on the product of nested repeat counts
 * small enough for subtask 2.
 */
function build(len, openP, closeP, maxDepth, cap, pickTimes = () => r.int(1, 9), pos = () => r.int(10, 99)) {
  let out = '';
  const times = [];
  let product = 1, lacking = 0;
  for (;;) {
    const remaining = len - out.length, depth = times.length;
    const canT = remaining - 3 >= depth;
    const canOpen = depth < maxDepth && remaining - 2 >= depth + 1 + 3;
    const canClose = depth > 0 && lacking === 0;
    const roll = r.next();
    let what;
    if (roll < openP && canOpen) what = 1;
    else if (roll < openP + closeP && canClose) what = 2;
    else if (canT) what = 0;
    else if (canClose) what = 2;
    else break;
    if (what === 0) {
      let v = pos();
      if (!out.includes('T') && v === 10) v = 99;   // the pointer starts at 10: the first move should not be free
      out += T(v);
      lacking = 0;
    } else if (what === 1) {
      let x = pickTimes();
      while (x > 1 && product * x > cap) x--;
      times.push(x);
      product *= x;
      lacking++;
      out += `L${x}`;
    } else {
      product /= times.pop();
      out += 'E';
    }
  }
  return out;
}

// Subtask 1: no loops, at most 50 characters.
const s1 = [
  lit('T10', 1),                       // already there
  lit('T99', 1),
  lit('T55T55T55', 1),
  lit('T99T10T99T10', 1),
  lit('T11T12T13T14T15', 1),
  lit(plain(16), 1),
  lit(plain(16), 1),
  lit(plain(16, far), 1),
  lit(plain(7), 1),
];

// Subtask 2: at most 10^4 characters, at most 3 * 10^4 T commands when written out.
const s2 = [
  lit('L1T50E', 2),
  lit('L9T10E', 2),                    // stays where it is, nine times
  lit('L2T30T70E', 2),                 // the way back from 70 to 30 counts once
  lit('L9T30T70E', 2),
  lit('T40L3T40ET40', 2),
  lit('L2L2L2T10T99EEE', 2),
  lit('L3T20L2T90EE', 2),              // the inner loop's end is the outer loop's end
  lit('L3L2T90ET20E', 2),              // the inner loop's start is the outer loop's start
  lit('L2T15EL3T15T80EL1T99T10E', 2),  // loops one after another
  lit(build(10000, 0.15, 0.15, 3, 9), 2),
  lit(build(10000, 0.3, 0.3, 30, 9), 2),
  lit(build(10000, 0.05, 0.05, 1, 9, () => 9, far), 2),
  lit(build(10000, 0.4, 0.1, 3000, 1, () => 1), 2),    // nested very deep, each loop once
  lit(build(10000, 0.2, 0.2, 8, 8, () => 2), 2),
  lit(plain(3333), 2),
  lit(build(300, 0.25, 0.25, 4, 9), 2),
];

// Subtask 3.
const s3 = [
  lit(`${'L9'.repeat(11)}T10T99${'E'.repeat(11)}`),    // 9^11 rounds
  lit(`${'L9'.repeat(15)}T77${'E'.repeat(15)}`),       // 9^15 rounds, but the pointer never moves
  lit(`L9L9L9L9L9L9L9L9L9T10L9T10T99ET10E${'E'.repeat(8)}`),
  lit(build(2000, 0.3, 0.25, 12, 1e9)),
  { params: [1, 100000, 0, 0, 0, 0, 500], label: '長度 10^5，沒有迴圈' },
  { params: [2, 100000, 150, 150, 6, 0, 300], label: '長度 10^5，迴圈最多 6 層' },
  { params: [3, 100000, 300, 280, 40, 0, 300], label: '長度 10^5，迴圈最多 40 層' },
  { params: [4, 100000, 250, 240, 12, 2, 900], label: '長度 10^5，迴圈都重複 9 次' },
  { params: [5, 100000, 400, 300, 11, 2, 1000], label: '長度 10^5，答案很大' },
  { params: [6, 100000, 990, 0, 30000, 1, 500], label: '長度 10^5，迴圈一層包一層，包了三萬層' },
  { params: [7, 100000, 500, 100, 20000, 0, 500], label: '長度 10^5，迴圈包得很深' },
  { params: [8, 100000, 30, 30, 1, 2, 1000], label: '長度 10^5，很多個不相包含的迴圈' },
  { params: [9, 99999, 200, 200, 25, 0, 0], label: '長度 99999' },
  { params: [10, 100000, 333, 333, 3, 2, 1000], label: '長度 10^5，三層以內，都重複 9 次' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 10, tests: s1 }, { points: 30, tests: s2 }, { points: 60, tests: s3 }] };
