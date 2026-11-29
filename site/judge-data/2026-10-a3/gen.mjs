import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261003);

// The statement promises at least one clap for the player; check it here.
function claps(nums, k, p) {
  const lo = Math.min(...nums), hi = Math.max(...nums);
  let count = 0;
  for (let v = lo; v <= hi; v++) {
    const who = ((v - lo) % nums.length) + 1;
    if (who === p && (Math.floor(v / 10) === k || v % 10 === k)) count++;
  }
  return count;
}

function test(k, p, nums) {
  if (claps(nums, k, p) < 1) throw new Error(`no clap: k=${k} p=${p} nums=${nums}`);
  return { input: `${nums.length} ${k} ${p}\n${nums.join(' ')}\n` };
}

// Subtask 1: N = 2 and the two numbers differ by exactly 3.
const s1 = [
  test(4, 1, [38, 41]),   // player 1 calls 38, 40
  test(4, 2, [38, 41]),   // player 2 calls 39, 41
  test(5, 2, [57, 54]),   // larger number written first; 55 has the digit twice
  test(5, 1, [54, 57]),   // 54 and 56: two claps
  test(1, 1, [1, 4]),     // single-digit numbers
  test(9, 2, [96, 99]),   // 97 and 99
  test(2, 2, [22, 19]),   // 20 and 22
  test(8, 1, [8, 11]),    // 8 is a one-digit number, 10 has no 8
];

const randomNums = (n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));

// Subtask 2.
const s2 = [
  test(3, 1, [1, 99, 50]),                         // the whole range 1..99 with 3 players
  test(7, 4, [99, 1, 30, 70, 12]),                 // 1..99 with 5 players
  test(9, 19, [...randomNums(48, 20, 80), 1, 99]), // N = 50: the player calls only 19 and 69
  test(6, 1, Array(50).fill(66)),                  // everyone wrote 66: one number called, two 6s, one clap
  test(4, 1, [44]),                                // a single player
  test(1, 2, [9, 21, 15]),                         // 10..19 all contain 1 in the tens place
  test(8, 3, randomNums(7, 1, 99).concat([3, 97])),
  test(2, 6, [12, 31, 25, 18, 29, 22]),            // 22 and 29 land on different players
  test(5, 2, [50, 59]),                            // every number has 5 in the tens place
  test(9, 1, [89, 99, 95, 91]),                    // 89, 93, 97: only the ones or only the tens digit
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
