// Small n first (where the degenerate 1 2 3 and repeated orders are easy to miss), then up to the limit.
const ns = [1, 2, 3, 4, 5, 6, 10, 17, 50, 64, 99, 100];
export default { subtasks: [{ points: 100, tests: ns.map((n) => ({ input: `${n}\n` })) }] };
