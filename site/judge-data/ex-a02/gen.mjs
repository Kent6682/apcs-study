const cases = [[1, 1], [7, 2], [2, 7], [1000, 1000], [999, 1], [36, 48]];
export default { subtasks: [{ points: 100, tests: cases.map(([w, h]) => ({ input: `${w} ${h}\n` })) }] };
