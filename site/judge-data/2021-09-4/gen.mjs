import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20210914);

/** single: one taster (subtask 1). Checks the promises of the statement. */
function lit(k, a, single = false) {
  const n = a.length;
  if (n < 1 || n > 1000000 || k < 1 || k > 20 || n * k > 5000000) throw new Error('bad n or k');
  if (single && k !== 1) throw new Error('subtask 1 has one taster');
  if (a.some((v) => !Number.isInteger(v) || v < 1 || v > 100000)) throw new Error('bad kind');
  return { input: `${n} ${k}\n${a.join(' ')}\n` };
}
const arr = (n, kinds) => Array.from({ length: n }, () => r.int(1, kinds));
const cycle = (n, kinds) => Array.from({ length: n }, (_, i) => (i % kinds) + 1);
/**
 * The most stalls that can be tasted. The answer, or what a typical mistake would print:
 *  greedy: the longest stretch first, then the longest of what is left, and so on
 *  overlap: every taster takes the longest stretch      one: only one taster
 */
function best(k, a, slip = '') {
  const n = a.length;
  // left[i]: the first stall of the longest stretch without a repeat that ends at stall i
  const left = Array(n).fill(0), seen = new Map();
  for (let i = 0, from = 0; i < n; i++) {
    if (seen.has(a[i]) && seen.get(a[i]) >= from) from = seen.get(a[i]) + 1;
    seen.set(a[i], i);
    left[i] = from;
  }
  const longest = Math.max(...left.map((l, i) => i - l + 1));
  if (slip === 'overlap') return k * longest;
  if (slip === 'one') return longest;
  if (slip === 'greedy') {
    const used = Array(n).fill(false);
    let total = 0;
    for (let t = 0; t < k; t++) {
      let bestLen = 0, bestAt = -1;
      for (let i = 0; i < n; i++) {
        const kinds = new Set();
        let j = i;
        while (j < n && !used[j] && !kinds.has(a[j])) { kinds.add(a[j]); j++; }
        if (j - i > bestLen) { bestLen = j - i; bestAt = i; }
      }
      for (let i = bestAt; i < bestAt + bestLen; i++) used[i] = true;
      total += bestLen;
    }
    return total;
  }
  let prev = Array(n + 1).fill(0);
  for (let t = 1; t <= k; t++) {
    const cur = Array(n + 1).fill(0);
    for (let i = 1; i <= n; i++) cur[i] = Math.max(cur[i - 1], prev[left[i - 1]] + (i - left[i - 1]));
    prev = cur;
  }
  return prev[n];
}
/** A random row on which every one of the listed mistakes prints something else than the answer. */
function telling(k, n, kinds, slips) {
  for (let tries = 0; tries < 100000; tries++) {
    const a = arr(n, kinds);
    const right = best(k, a);
    if (slips.every((slip) => best(k, a, slip) !== right)) return lit(k, a);
  }
  throw new Error(`no telling row for ${k} ${n} ${slips}`);
}
const TRAPS = ['greedy', 'overlap', 'one'];
const S = (a) => lit(1, a, true);

// Subtask 1: one taster.
const s1 = [
  S([5]),
  S([5, 5]),
  S([1, 2, 3]),
  S([1, 2, 1]),
  S([1, 2, 3, 1, 2, 3]),            // any three in a row
  S([1, 1, 2, 3, 4, 4]),            // the best stretch is in the middle
  S([1, 2, 3, 4, 1, 5, 6]),         // 2 3 4 1 5 6: the stretch starts after the first 1
  S([1, 2, 3, 2, 1, 4, 5]),         // after the second 2 the start jumps past the first 2, not back to the first 1
  S(arr(2000, 30)),
  S(arr(2000, 2000)),
  S(cycle(2000, 77)),
  { params: [1, 1000000, 1, 0, 100000], label: 'n = 10^6，k = 1，種類很多' },
  { params: [2, 1000000, 1, 0, 300], label: 'n = 10^6，k = 1，300 種' },
  { params: [3, 1000000, 1, 1, 100000], label: 'n = 10^6，k = 1，1 到 10^5 重複' },
  { params: [4, 1000000, 1, 2, 0], label: 'n = 10^6，k = 1，全部同一種' },
  { params: [5, 1000000, 1, 3, 500], label: 'n = 10^6，k = 1，一段一段不重複' },
  { params: [6, 1000000, 1, 5, 7], label: 'n = 10^6，k = 1，1 到 7 來回' },
  { params: [7, 999999, 1, 4, 5000], label: 'n = 999999，k = 1，規律中夾雜例外' },
];

// Subtask 2.
const s2 = [
  lit(2, [5]),                           // more tasters than stalls
  lit(2, [1, 2, 1, 2]),                  // 1 2 and 1 2
  lit(2, [1, 2, 3, 1, 2, 3, 1]),         // two stretches of three; the last stall is left over
  lit(2, [1, 1, 1, 2, 3, 4, 1, 1, 5, 6]),   // the longest stretch (2 3 4 1) and then 1 5 6
  lit(2, [1, 2, 3, 1, 4, 3]),            // the longest stretch (2 3 1 4) sits across the two good halves: 6, not 5
  lit(3, [1, 2, 3, 1, 4, 3, 5, 6, 7, 5, 8, 7]),   // the same trap twice
  lit(2, [1, 2, 3, 2, 1, 2, 3]),         // the stretches of three overlap each other
  telling(2, 16, 5, TRAPS),
  telling(3, 24, 6, TRAPS),
  telling(5, 60, 8, TRAPS),
  telling(3, 100, 12, TRAPS),
  telling(8, 120, 7, TRAPS),
  telling(20, 150, 9, TRAPS),
  { params: [11, 1000000, 5, 0, 100000], label: 'n = 10^6，k = 5，種類很多' },
  { params: [13, 250000, 20, 0, 50], label: 'n = 250000，k = 20，50 種' },
  { params: [16, 250000, 20, 3, 4000], label: 'n = 250000，k = 20，一段一段不重複' },
  { params: [17, 1000000, 5, 3, 60000], label: 'n = 10^6，k = 5，一段一段不重複' },
  { params: [19, 250000, 20, 4, 3000], label: 'n = 250000，k = 20，規律中夾雜例外' },
  { params: [20, 1000000, 2, 0, 1000], label: 'n = 10^6，k = 2，1000 種' },
  { params: [21, 250000, 20, 6, 4000], label: 'n = 250000，k = 20，最長的一段橫跨兩段好的' },
  { params: [22, 1000000, 2, 6, 25000], label: 'n = 10^6，k = 2，最長的一段橫跨兩段好的' },
  { params: [23, 500000, 10, 6, 15000], label: 'n = 500000，k = 10，最長的一段橫跨兩段好的' },
  { params: [24, 250000, 20, 6, 3], label: 'n = 250000，k = 20，很短的陷阱' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 50, tests: s1 }, { points: 50, tests: s2 }] };
