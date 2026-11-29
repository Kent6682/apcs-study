import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20260113);

const HANDS = [0, 2, 5];
const test = (rounds) => ({ input: `${rounds.length}\n${rounds.map((x) => x.join(' ')).join('\n')}\n` });

function random(n, ties, hands = HANDS) {
  const rounds = [];
  while (rounds.length < n) {
    const a = hands[r.int(0, hands.length - 1)], b = hands[r.int(0, hands.length - 1)];
    if (a === b && !ties) continue;
    rounds.push([a, b]);
  }
  return test(rounds);
}

// Subtask 1: no ties.
const s1 = [
  test([[0, 2]]),                 // rock beats scissors: +1 and -2
  test([[2, 0]]),
  test([[2, 5]]),                 // scissors beats paper: +2 and -1
  test([[5, 2]]),
  test([[5, 0]]),                 // paper beats rock: +1 and -1
  test([[0, 5]]),
  test([[0, 2], [2, 5], [5, 0], [2, 0], [5, 2], [0, 5]]),   // every result once
  random(200, false),
  random(200, false, [0, 2]),     // rock against scissors only
  random(200, false, [2, 5]),
  random(199, false),
  test(Array(200).fill([2, 5])),  // largest scores: 400 and -200
];

// Subtask 2.
const s2 = [
  test([[2, 2]]),                 // both lose 2
  test([[0, 0]]),                 // nothing happens
  test([[5, 5]]),
  test([[2, 2], [0, 0], [5, 5], [2, 2]]),
  test(Array(200).fill([2, 2])),  // -400 each
  random(200, true),
  random(200, true, [2]),
  random(200, true, [0, 5]),
  random(200, true, [2, 5]),
  random(57, true),
  random(200, true),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
