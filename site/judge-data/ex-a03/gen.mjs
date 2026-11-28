// Every boundary of the score table, both sides.
const scores = [100, 90, 89, 70, 69, 50, 49, 30, 29, 0];
export default { subtasks: [{ points: 100, tests: scores.map((s) => ({ input: `${s}\n` })) }] };
