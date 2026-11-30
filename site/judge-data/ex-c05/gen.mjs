// Every awkward shape: single cells, single rows and columns, squares, and the largest tables.
const sizes = [
  [1, 1], [1, 2], [2, 1], [1, 50], [50, 1], [2, 2], [2, 3], [3, 2], [3, 3], [4, 4],
  [5, 3], [3, 7], [10, 10], [17, 23], [50, 50], [50, 49], [49, 50], [2, 50], [50, 2],
];
export default { subtasks: [{ points: 100, tests: sizes.map(([R, C]) => ({ input: `${R} ${C}\n` })) }] };
