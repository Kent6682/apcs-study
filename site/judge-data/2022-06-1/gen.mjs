/** Checks the promises of the statement. distinct: the three numbers must all differ (subtask 1). */
function lit(a, b, c, distinct = false) {
  const all = [a, b, c];
  if (all.some((v) => !Number.isInteger(v) || v < 1 || v > 9)) throw new Error(`bad numbers ${all}`);
  if (distinct && new Set(all).size !== 3) throw new Error(`not all different: ${all}`);
  return { input: `${a} ${b} ${c}\n` };
}

// Subtask 1: all different. Every order of small, middle and large appears.
const s1 = [
  [1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1],
  [7, 8, 9], [9, 8, 7], [1, 5, 9], [9, 1, 5], [5, 9, 1], [4, 6, 2], [8, 3, 6], [2, 9, 4],
].map(([a, b, c]) => lit(a, b, c, true));

// Subtask 2: the equal ones can be in any two places, and can be the largest or the smallest.
const s2 = [
  [1, 1, 1], [2, 2, 2], [3, 3, 3], [4, 4, 4], [5, 5, 5], [6, 6, 6], [7, 7, 7], [8, 8, 8], [9, 9, 9],   // all nine
  [2, 2, 7], [2, 7, 2], [7, 2, 2],
  [7, 7, 2], [7, 2, 7], [2, 7, 7],
  [1, 1, 9], [3, 8, 1],
].map(([a, b, c]) => lit(a, b, c));

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
