import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20171012);

/** sub: 1 (length <= 20, k = 1), 2 (length <= 100, k <= 2) or 3. Checks the promises of the statement. */
function lit(k, text, sub = 3) {
  if (!/^[A-Za-z]+$/.test(text) || text.length > 5000 || k < 1 || k > 100000) throw new Error('bad input');
  if (sub === 1 && (text.length > 20 || k !== 1)) throw new Error('not subtask 1');
  if (sub === 2 && (text.length > 100 || k > 2)) throw new Error('not subtask 2');
  return { input: `${k}\n${text}\n` };
}
const isUpper = (ch) => ch >= 'A' && ch <= 'Z';
/**
 * The longest k-alternating piece. The answer, or what a typical mistake would print:
 *  long: a run longer than k is used like a run of exactly k (and the chain goes on through it)
 *  cut: a run longer than k ends the chain and nothing starts in it
 *  atLeast: runs of at least k letters count with their whole length
 *  one: a single piece does not count (at least two pieces are needed)
 */
function longest(k, text, slip = '') {
  const runs = [];
  for (let i = 0; i < text.length;) {
    let j = i;
    while (j < text.length && isUpper(text[j]) === isUpper(text[i])) j++;
    runs.push(j - i);
    i = j;
  }
  let best = 0, cur = 0, pieces = 0;
  const note = () => { if (slip !== 'one' || pieces >= 2) best = Math.max(best, cur); };
  for (const len of runs) {
    if (len < k) { cur = 0; pieces = 0; }
    else if (len === k) { cur += k; pieces++; note(); }
    else if (slip === 'long') { cur += k; pieces++; note(); }
    else if (slip === 'atLeast') { cur += len; pieces++; note(); }
    else if (slip === 'cut') { cur = 0; pieces = 0; }
    else { cur += k; pieces++; note(); cur = k; pieces = 1; }
  }
  return best;
}
/** A string of runs with lengths around k. */
function runsText(n, k, spread) {
  let text = '', upper = r.int(0, 1) === 1;
  while (text.length < n) {
    const len = Math.max(1, k + r.int(-spread, spread));
    for (let i = 0; i < len && text.length < n; i++) text += String.fromCharCode((upper ? 65 : 97) + r.int(0, 25));
    upper = !upper;
  }
  return text;
}
/** A random string on which every one of the listed mistakes prints something else than the answer. */
function telling(n, k, spread, slips, sub = 3) {
  for (let tries = 0; tries < 100000; tries++) {
    const text = runsText(n, k, spread);
    const right = longest(k, text);
    if (slips.every((slip) => longest(k, text, slip) !== right)) return lit(k, text, sub);
  }
  throw new Error(`no telling string for ${n} ${k} ${slips}`);
}
const ALL = ['long', 'cut', 'atLeast'];     // 'one' only shows when the answer is a single piece: see the hand-made tests

// Subtask 1: length <= 20, k = 1.
const s1 = [
  lit(1, 'a', 1),
  lit(1, 'aBBdaaa', 1),
  lit(1, 'AAAA', 1),                     // one letter is a piece: 1
  lit(1, 'aBcDeFgH', 1),                 // everything
  lit(1, 'aaBcDDe', 1),
  lit(1, 'AbCCdEfGGGhIj', 1),
  telling(12, 1, 1, ['long', 'cut', 'atLeast'], 1),
  telling(20, 1, 1, ['long', 'cut', 'atLeast'], 1),
  telling(20, 1, 2, ['long', 'cut', 'atLeast'], 1),
  telling(20, 1, 1, ['long', 'atLeast'], 1),
];

// Subtask 2: length <= 100, k <= 2.
const s2 = [
  lit(2, 'aafAXbbCDCCC', 2),
  lit(2, 'ab', 2),
  lit(2, 'a', 2),                        // 0
  lit(2, 'aBcDeF', 2),                   // runs of one: 0
  lit(2, 'abcdefg', 2),                  // one long run: 2
  lit(2, 'abCDefG', 2),
  lit(2, 'ABcdEFGhi', 2),
  telling(30, 2, 1, ALL, 2),
  telling(60, 2, 1, ALL, 2),
  telling(100, 2, 1, ALL, 2),
  telling(100, 2, 2, ALL, 2),
  telling(100, 1, 1, ['long', 'cut', 'atLeast'], 2),
  telling(99, 2, 1, ALL, 2),
];

// Subtask 3.
const s3 = [
  lit(3, 'DDaasAAbbCC'),
  lit(3, 'DDaaAAbbCC'),
  lit(100000, 'abc'),                    // k longer than the string: 0
  telling(200, 3, 1, ALL),
  telling(1000, 5, 2, ALL),
  telling(3000, 10, 2, ALL),
  { params: [1, 100000, 1, 4, 0], label: '長度 100000，k = 1，隨機大小寫' },
  { params: [2, 100000, 3, 0, 6], label: '長度 100000，k = 3，每段長度 1 到 6' },
  { params: [3, 100000, 7, 1, 40], label: '長度 100000，k = 7，偶爾有太短或太長的段' },
  { params: [4, 100000, 100, 1, 12], label: '長度 100000，k = 100' },
  { params: [5, 100000, 50, 2, 0], label: '長度 100000，每段都是 51 個（k = 50）' },
  { params: [6, 100000, 1, 3, 0], label: '長度 100000，k = 1，大小寫完全交錯：整個字串' },
  { params: [12, 100000, 2, 3, 0], label: '長度 100000，每段剛好 2 個：整個字串' },
  { params: [7, 100000, 50000, 3, 0], label: '長度 100000，k = 50000' },
  { params: [8, 100000, 100000, 3, 0], label: '長度 100000，k = 100000，整個字串同樣大小寫' },
  { params: [9, 100000, 99999, 2, 0], label: '長度 100000，k = 99999，整個字串同樣大小寫' },
  { params: [10, 99999, 3, 1, 400], label: '長度 99999，k = 3，很長的交錯字串中偶爾斷開' },
  { params: [11, 100000, 1, 1, 3], label: '長度 100000，k = 1，常常有連續同樣大小寫' },
  { params: [13, 100000, 3, 3, 0], label: '長度 100000，每段剛好 3 個：整個字串' },
  { params: [14, 100000, 1, 1, 50000], label: '長度 100000，k = 1，大小寫交錯，極少數地方斷開' },
  { params: [15, 100000, 20000, 3, 0], label: '長度 100000，k = 20000，每段剛好 20000 個' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 30, tests: s2 }, { points: 50, tests: s3 }] };
