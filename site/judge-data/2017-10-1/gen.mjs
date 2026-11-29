/** bits: a and b are 0 or 1 (subtask 1). Checks the promises of the statement. */
function lit(a, b, r, bits = false) {
  if (![a, b].every((v) => Number.isInteger(v) && v >= 0 && v < 10000) || (r !== 0 && r !== 1)) throw new Error('bad input');
  if (bits && (a > 1 || b > 1)) throw new Error('subtask 1 has only 0 and 1');
  return { input: `${a} ${b} ${r}\n` };
}

// Subtask 1: all eight inputs.
const s1 = [];
for (const a of [0, 1]) for (const b of [0, 1]) for (const r of [0, 1]) s1.push(lit(a, b, r, true));

// Subtask 2: other numbers than 1 stand for true. 1 & 2 is 0, 5 ^ 5 is 0, 6 | 0 is 6, 3 ^ 1 is 2: the bit operators go wrong.
const s2 = [
  lit(3, 0, 1), lit(0, 5, 0), lit(7, 2, 1), lit(4, 4, 0),
  lit(1, 2, 1), lit(1, 2, 0),            // 1 & 2 = 0
  lit(2, 4, 1), lit(8, 7, 0),
  lit(5, 5, 0), lit(5, 5, 1),            // 5 ^ 5 = 0, which happens to be right
  lit(3, 1, 0), lit(3, 1, 1),            // 3 ^ 1 = 2
  lit(6, 0, 1), lit(0, 6, 0),
  lit(9999, 9999, 1), lit(9999, 0, 0), lit(0, 9999, 1),
  lit(4096, 4095, 1), lit(4096, 4095, 0),
  lit(0, 0, 1), lit(0, 0, 0),
  lit(2, 2, 1), lit(10, 5, 0), lit(1234, 4321, 1),
];

export default { subtasks: [{ points: 80, tests: s1 }, { points: 20, tests: s2 }] };
