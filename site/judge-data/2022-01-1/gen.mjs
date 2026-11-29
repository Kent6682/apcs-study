import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20220111);

/** Checks the promises of the statement. */
function lit(d, prices) {
  const n = prices.length;
  if (n < 1 || n > 100 || d < 1 || d > 100) throw new Error('bad n or D');
  if (prices.some((v) => !Number.isInteger(v) || v < 1 || v > 100)) throw new Error('bad price');
  return { input: `${n} ${d}\n${prices.join(' ')}\n` };
}
const random = (n, d, lo = 1, hi = 100) => [d, Array.from({ length: n }, () => r.int(lo, hi))];
/** Swings between a low band and a high band, so that there are many trades. */
function swing(n, d, low, high, noise) {
  const prices = [];
  for (let i = 0; i < n; i++) {
    const base = Math.floor(i / 2) % 2 === 0 ? low : high;
    prices.push(Math.max(1, Math.min(100, base + r.int(-noise, noise))));
  }
  return [d, prices];
}

/**
 * Prices that keep landing on or right next to the limit: while a share is held the
 * next price is the buying price + d - 1, + d or + d + 1; otherwise the selling
 * price - d - 1, - d or - d + 1. (A price that would leave 1..100 is replaced by a random one.)
 */
function close(n, d) {
  const prices = [r.int(Math.max(1, 50 - d), Math.min(100, 50 + d))];
  let holding = true, last = prices[0];
  while (prices.length < n) {
    let next = holding ? last + d + r.int(-1, 1) : last - d + r.int(-1, 1);
    if (next < 1 || next > 100) next = r.int(1, 100);
    prices.push(next);
    if (holding && next >= last + d) { holding = false; last = next; }
    else if (!holding && next <= last - d) { holding = true; last = next; }
  }
  return [d, prices];
}
/**
 * The profit. The answer, or what a typical mistake would print:
 *  strictSell: sells only when the price is more than d above    strictBuy: buys only when it is more than d below
 *  sellLast: a share left at the end is sold at the last price   noRef: selling does not move the price to compare with
 *  prev: compares with the price just before
 */
function trade(d, p, slip = '') {
  let holding = true, ref = p[0], profit = 0;
  for (let i = 1; i < p.length; i++) {
    const base = slip === 'prev' ? p[i - 1] : ref;
    if (holding) {
      if (slip === 'strictSell' ? p[i] > base + d : p[i] >= base + d) {
        profit += p[i] - ref;
        holding = false;
        if (slip !== 'noRef') ref = p[i];
      }
    } else if (slip === 'strictBuy' ? p[i] < base - d : p[i] <= base - d) {
      holding = true;
      ref = p[i];
    }
  }
  if (holding && slip === 'sellLast') profit += p[p.length - 1] - ref;
  return profit;
}
/** Prices from `make` on which every one of the listed mistakes prints something else than the answer. */
function telling(make, slips) {
  for (let tries = 0; tries < 200000; tries++) {
    const [d, prices] = make();
    const right = trade(d, prices);
    if (slips.every((slip) => trade(d, prices, slip) !== right)) return lit(d, prices);
  }
  throw new Error(`no telling prices for ${slips}`);
}
const ALL = ['strictSell', 'strictBuy', 'sellLast', 'noRef', 'prev'];

// Subtask 1: three prices.
const s1 = [
  lit(10, [50, 60, 50]),          // sells at exactly +D, buys back at exactly -D: the share at the end does not count
  lit(10, [50, 59, 70]),          // 59 is not enough, 70 is: 20
  lit(10, [50, 61, 52]),          // sells; 52 is not low enough to buy
  lit(10, [50, 40, 30]),          // only falls: never sold
  lit(5, [20, 30, 40]),           // sold at 30; the next price is higher, so nothing more: 10
  lit(1, [7, 7, 7]),
  lit(100, [1, 100, 1]),          // +99 is not +100
  lit(99, [1, 100, 1]),           // sells for 99, buys again at 1
  lit(3, [10, 13, 9]),
  lit(3, [10, 12, 14]),           // 12 is not enough; 14 is measured from 10, not from 12
  telling(() => close(3, 7), ['sellLast']),
  telling(() => close(3, 1), ['strictSell']),
  telling(() => close(3, 25), ['sellLast']),         // with three prices, buying again cannot change the profit
  telling(() => close(3, 13), ['strictSell', 'prev']),
  telling(() => close(3, 4), ['prev']),
  telling(() => close(3, 30), ['sellLast', 'prev']),
  telling(() => random(3, 9), ['sellLast']),
  telling(() => random(3, 20), ['prev']),
];

// Subtask 2.
const s2 = [
  lit(10, [42]),                  // a single price: bought, never sold
  lit(10, [30, 20, 45, 38, 35, 20, 31, 30]),
  lit(1, Array.from({ length: 100 }, (_, i) => (i % 2 ? 2 : 1))),      // sells and buys at every step
  lit(1, Array.from({ length: 100 }, (_, i) => i + 1)),                // rises all the time: sold once, at 2
  lit(5, Array.from({ length: 100 }, (_, i) => 100 - i)),              // falls all the time
  lit(10, Array.from({ length: 100 }, (_, i) => 50 + (i % 20 < 10 ? i % 20 : 20 - (i % 20)))),   // up 10, down 10
  lit(100, Array.from({ length: 100 }, (_, i) => (i % 2 ? 100 : 1))),  // never far enough
  telling(() => swing(100, 10, 30, 45, 3), ['sellLast', 'noRef', 'prev']),
  telling(() => swing(100, 20, 20, 60, 15), ['sellLast', 'noRef', 'prev']),
  telling(() => swing(99, 30, 10, 90, 20), ['sellLast', 'noRef', 'prev']),
  telling(() => close(100, 5), ALL),
  telling(() => close(100, 10), ALL),
  telling(() => close(100, 2), ALL),
  telling(() => close(100, 17), ALL),
  telling(() => close(100, 30), ALL),
  telling(() => close(57, 8), ALL),
  telling(() => random(100, 5), ['sellLast', 'noRef', 'prev']),
  telling(() => random(100, 25), ['sellLast', 'noRef', 'prev']),
];

export default { subtasks: [{ points: 50, tests: s1 }, { points: 50, tests: s2 }] };
