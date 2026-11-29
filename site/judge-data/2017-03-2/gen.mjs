/** sub: 1 (N <= 100, groups of at most 2), 2 (N <= 1000) or 3. Checks the promises of the statement. */
function lit(to, sub = 2) {
  const n = to.length;
  if (n < 1 || n > 1000 || (sub === 1 && n > 100)) throw new Error('bad N');
  if (new Set(to).size !== n || to.some((v) => !Number.isInteger(v) || v < 0 || v >= n)) throw new Error('not a permutation');
  if (sub === 1 && to.some((v, i) => to[v] !== i)) throw new Error('subtask 1: groups of at most 2');
  return { input: `${n}\n${to.join(' ')}\n` };
}

// Subtask 1: N <= 100, pairs and singles.
const s1 = [
  lit([0], 1),
  lit([1, 0], 1),
  lit([0, 1], 1),
  lit([0, 2, 1], 1),
  lit([3, 2, 1, 0], 1),                     // 0-3 and 1-2
  lit([0, 1, 2, 3, 4], 1),
  { params: [1, 100, 4, 100], label: 'N = 100，全部兩兩一組' },
  { params: [2, 100, 4, 50], label: 'N = 100，一半的人兩兩一組' },
  { params: [3, 100, 2, 0], label: 'N = 100，每個人的好友都是自己' },
  { params: [4, 99, 4, 80], label: 'N = 99' },
  { params: [5, 100, 4, 10], label: 'N = 100，只有少數人兩兩一組' },
];

// Subtask 2: N <= 1000.
const s2 = [
  lit([4, 7, 2, 9, 6, 0, 8, 1, 5, 3]),
  lit([1, 2, 0, 4, 3, 5]),
  lit([1, 2, 3, 4, 0]),
  lit([4, 0, 1, 2, 3]),                     // one cycle that runs backwards
  { params: [11, 1000, 0, 0], label: 'N = 1000，隨機' },
  { params: [12, 1000, 1, 0], label: 'N = 1000，所有人在同一個小群體' },
  { params: [13, 1000, 3, 3], label: 'N = 1000，每個小群體 3 人' },
  { params: [14, 1000, 3, 7], label: 'N = 1000，每個小群體 7 人' },
  { params: [15, 1000, 4, 60], label: 'N = 1000，兩人一組或一個人' },
  { params: [16, 999, 0, 0], label: 'N = 999，隨機' },
  { params: [17, 1000, 3, 500], label: 'N = 1000，兩個 500 人的小群體' },
];

// Subtask 3.
const s3 = [
  { params: [21, 50000, 0, 0], label: 'N = 50000，隨機' },
  { params: [22, 50000, 1, 0], label: 'N = 50000，所有人在同一個小群體' },
  { params: [23, 50000, 2, 0], label: 'N = 50000，每個人的好友都是自己' },
  { params: [24, 50000, 3, 2], label: 'N = 50000，全部兩兩一組' },
  { params: [25, 50000, 3, 5], label: 'N = 50000，每個小群體 5 人' },
  { params: [26, 50000, 3, 1000], label: 'N = 50000，每個小群體 1000 人' },
  { params: [27, 50000, 3, 25000], label: 'N = 50000，兩個 25000 人的小群體' },
  { params: [28, 50000, 4, 50], label: 'N = 50000，兩人一組或一個人' },
  { params: [29, 49999, 0, 0], label: 'N = 49999，隨機' },
  { params: [30, 50000, 3, 49999], label: 'N = 50000，一個 49999 人的小群體和一個人' },
  { params: [31, 1001, 0, 0], label: 'N = 1001，隨機' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 30, tests: s2 }, { points: 50, tests: s3 }] };
