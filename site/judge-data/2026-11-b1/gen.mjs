import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261121);

const fmt = (prices, d) => `${prices.length} ${prices[0].length}\n${prices.map((row) => row.join(' ')).join('\n')}\n${d.join(' ')}\n`;

/** price() gives one listed price; missing is the chance that a shop does not sell an item. */
function random(m, n, price, discount, missing = 0) {
  const prices = Array.from({ length: m }, () => Array.from({ length: n }, () => (r.next() < missing ? -1 : price())));
  // Every item must be sold somewhere.
  for (let j = 0; j < n; j++) {
    if (prices.every((row) => row[j] === -1)) prices[r.int(0, m - 1)][j] = price();
  }
  return { input: fmt(prices, Array.from({ length: m }, discount)) };
}

const anyPrice = () => r.int(0, 500) * 100;
const anyDiscount = () => r.int(0, 100);

// Subtask 1: every shop sells everything.
const s1 = [
  { input: fmt([[500]], [30]) },
  { input: fmt([[800, 800, 800, 800], [800, 800, 800, 800], [800, 800, 800, 800]], [15, 15, 15]) }, // all equal: always shop 1
  { input: fmt([[1000, 400], [500, 800]], [50, 0]) },   // 500 vs 500, then 200 vs 800
  { input: fmt([[500, 800], [1000, 400]], [0, 50]) },   // same prices, shops swapped
  { input: fmt([[50000, 100], [100, 50000]], [99, 1]) }, // the listed price alone picks the wrong shop
  { input: fmt([[300, 0, 700], [0, 900, 700], [100, 100, 100]], [0, 100, 100]) }, // zero prices and a 100% discount
  random(50, 50, anyPrice, anyDiscount),
  random(50, 50, () => r.int(1, 2) * 1000, () => r.int(0, 1) * 50), // few distinct sale prices: ties everywhere
  random(50, 1, anyPrice, anyDiscount),
  random(1, 50, anyPrice, anyDiscount),
  random(50, 50, () => 50000, () => 0),                  // largest total
];

// Subtask 2: some shops do not sell some items.
const s2 = [
  { input: fmt([[-1, -1, 300], [-1, 200, -1], [100, -1, -1]], [0, 0, 0]) }, // one seller per item
  { input: fmt([[-1, 600], [600, -1], [600, 600]], [0, 0, 0]) },            // the cheapest tie starts after a -1
  { input: fmt([[-1, 100], [100, -1]], [100, 100]) },                       // -1 must not be read as a price of -1
  { input: fmt([[0, -1], [-1, 0], [0, 0]], [50, 50, 50]) },
  random(10, 10, anyPrice, anyDiscount, 0.3),
  random(50, 50, anyPrice, anyDiscount, 0.3),
  random(50, 50, anyPrice, anyDiscount, 0.9),
  random(50, 50, () => r.int(1, 3) * 100, () => r.int(0, 2) * 50, 0.5),
  random(50, 50, anyPrice, () => 100, 0.5),              // everything that is sold is free
  random(2, 50, anyPrice, anyDiscount, 0.5),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
