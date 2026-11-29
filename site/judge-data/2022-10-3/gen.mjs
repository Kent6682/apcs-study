import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20221013);

/**
 * Checks that the numbers are the record of one cave and returns its size.
 * limit 1: at most 20 chambers, all even; limit 2: at most 1000 chambers.
 */
function lit(numbers, limit = 3) {
  let at = 0, chambers = 0, deepest = 0;
  function read(depth) {
    if (at >= numbers.length) throw new Error('the record stops too early');
    const id = numbers[at++];
    if (id === 0) return;
    if (!Number.isInteger(id) || id < 1 || id > 100000) throw new Error(`bad number ${id}`);
    chambers++;
    deepest = Math.max(deepest, depth);
    for (let b = 0; b < (id % 2 === 0 ? 2 : 3); b++) read(depth + 1);
  }
  read(1);
  if (at !== numbers.length) throw new Error('numbers left over');
  if (chambers < 1 || numbers.length > 1000000 || deepest > 40) throw new Error(`bad cave: ${chambers} chambers, depth ${deepest}`);
  if (limit === 1 && (chambers > 20 || numbers.some((v) => v % 2))) throw new Error('not a subtask 1 cave');
  if (limit === 2 && chambers > 1000) throw new Error('not a subtask 2 cave');
  return { input: `${numbers.join(' ')}\n` };
}

/**
 * A random cave with at most maxChambers chambers.
 * grow: chance that a branch leads to a chamber; pickId(depth) gives its number.
 */
function cave(maxChambers, maxDepth, grow, pickId) {
  const out = [];
  let chambers = 0;
  function branch(depth) {
    if (depth > 1 && (depth > maxDepth || chambers >= maxChambers || r.next() >= grow)) {
      out.push(0);
      return;
    }
    const id = pickId(depth);
    chambers++;
    out.push(id);
    for (let b = 0; b < (id % 2 === 0 ? 2 : 3); b++) branch(depth + 1);
  }
  branch(1);
  return out;
}
const even = (max) => () => 2 * r.int(1, max / 2);
const any = (max) => () => r.int(1, max);

// Subtask 1: at most 20 chambers, all even.
const s1 = [
  lit([8, 0, 0], 1),                              // one chamber: nothing is next to anything
  lit([2, 4, 0, 0, 0], 1),
  lit([2, 0, 4, 0, 0], 1),
  lit([100000, 2, 0, 0, 2, 0, 0], 1),
  lit([6, 6, 6, 0, 0, 6, 0, 0, 6, 0, 0], 1),      // all the same number
  lit([2, 4, 6, 8, 10, 0, 0, 0, 0, 0, 0], 1),     // a chain to the left
  lit([2, 0, 4, 0, 6, 0, 8, 0, 10, 0, 0], 1),     // a chain to the right
  lit(cave(20, 40, 0.7, even(100000)), 1),
  lit(cave(20, 40, 0.8, even(100000)), 1),
  lit(cave(20, 5, 0.9, even(50)), 1),
  lit(cave(20, 40, 0.95, even(100000)), 1),
  lit(cave(20, 20, 0.6, even(10)), 1),
];

// Subtask 2: at most 1000 chambers.
const s2 = [
  lit([7, 0, 0, 0], 2),
  lit([1, 2, 0, 0, 3, 0, 0, 0, 4, 0, 0], 2),
  lit([5, 0, 0, 9, 0, 0, 0], 2),                  // only the right branch of an odd chamber
  lit([5, 0, 9, 0, 0, 0, 0], 2),                  // only the middle branch
  lit([3, 1, 0, 0, 0, 100000, 0, 0, 99999, 0, 0, 0], 2),
  lit(cave(1000, 40, 0.6, any(100000)), 2),
  lit(cave(1000, 40, 0.7, any(100000)), 2),
  lit(cave(1000, 10, 0.95, any(100000)), 2),
  lit(cave(1000, 40, 0.9, any(9)), 2),
  lit(cave(1000, 40, 0.8, () => 2 * r.int(0, 49999) + 1), 2),   // every chamber odd
  lit(cave(1000, 40, 0.75, (d) => (d % 2 ? 1 : 100000)), 2),
  lit(cave(300, 40, 0.98, any(100000)), 2),
];

// Subtask 3.
const s3 = [
  lit(cave(5000, 40, 0.7, any(100000))),
  { params: [1, 1000000, 40, 700, 0, 100000, 0], label: '一百萬個數字，隨機的石窟' },
  { params: [2, 1000000, 40, 1000, 0, 100000, 0], label: '一百萬個數字，每條分支都盡量有石室' },
  { params: [3, 1000000, 40, 800, 0, 100000, 1], label: '一百萬個數字，相鄰的編號差很大' },
  { params: [4, 1000000, 40, 650, 1, 100000, 0], label: '一百萬個數字，編號都是偶數' },
  { params: [5, 1000000, 13, 1000, 0, 100000, 1], label: '只有 13 層，每一層都長滿' },
  { params: [6, 1000000, 40, 550, 0, 99999, 2], label: '一百萬個數字，編號都很接近' },
  { params: [7, 999999, 40, 900, 0, 7, 0], label: '999999 個數字，編號很小' },
  { params: [8, 1000000, 40, 620, 0, 100000, 0], label: '一百萬個數字，分支比較稀疏' },
  { params: [9, 400000, 40, 750, 0, 100000, 1], label: '四十萬個數字，相鄰的編號差很大' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 20, tests: s2 }, { points: 60, tests: s3 }] };
