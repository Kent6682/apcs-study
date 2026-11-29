const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijkl';

/** sub: 1 (m = 2, n <= 1000), 2 or 3 (m <= 26, different sets) or 4. Checks the promises of the statement. */
function lit(m, strings, sub = 4) {
  const n = strings.length;
  if (m < 2 || m > 38 || n < 1 || n > 1000) throw new Error('bad m or n');
  if (sub === 1 && m !== 2) throw new Error('subtask 1 has m = 2');
  if ((sub === 2 || sub === 3) && m > 26) throw new Error('subtasks 2 and 3 have m <= 26');
  const allowed = new Set(LETTERS.slice(0, m));
  const sets = strings.map((s) => {
    if (s.length < 1 || s.length > 1000 || [...s].some((ch) => !allowed.has(ch))) throw new Error(`bad string ${s}`);
    return [...new Set(s)].sort().join('');
  });
  if ((sub === 2 || sub === 3) && new Set(sets).size !== n) throw new Error('two strings with the same set');
  return { input: `${m} ${n}\n${strings.join('\n')}\n` };
}

// Subtask 1: m = 2, n <= 1000. Sets may repeat here.
const s1 = [
  lit(2, ['A', 'B'], 1),
  lit(2, ['A', 'AB', 'A'], 1),
  lit(2, ['AB', 'BA', 'ABAB'], 1),
  lit(2, ['A', 'B', 'AAA', 'BB', 'AB', 'B'], 1),         // 2 times 3
  lit(2, ['B'], 1),
  { params: [1, 2, 1000, 1, 1, 0], label: 'm = 2，n = 1000' },
  { params: [2, 2, 1000, 2, 1, 30], label: 'm = 2，n = 1000，字母會重複' },
  { params: [3, 2, 999, 1, 1, 998], label: 'm = 2，字串很長' },
];

// Subtask 2: m <= 26, n <= 10000, all sets different.
const s2 = [
  lit(3, ['ABB', 'C', 'BC'], 2),                         // only the first two
  lit(3, ['A', 'B', 'C', 'AB', 'AC', 'BC', 'ABC'], 2),   // every set of three characters: 3 pairs
  lit(4, ['AB', 'CD', 'ABC', 'D', 'AC', 'BDA'], 2),      // BDA and AC share A
  lit(26, [LETTERS.slice(0, 13), LETTERS.slice(13, 26), LETTERS.slice(0, 26), LETTERS.slice(12, 26)], 2),
  { params: [11, 4, 14, 0, 100, 3], label: 'm = 4，全部 14 種可能' },
  { params: [12, 8, 254, 0, 100, 5], label: 'm = 8，全部 254 種可能' },
  { params: [13, 13, 8000, 0, 100, 4], label: 'm = 13，n = 8000，幾乎所有集合都出現' },
  { params: [14, 14, 10000, 0, 30, 2], label: 'm = 14，n = 10000' },
  { params: [15, 26, 10000, 0, 50, 0], label: 'm = 26，n = 10000' },
  { params: [16, 26, 10000, 0, 5, 20], label: 'm = 26，n = 10000，互補的很少' },
  { params: [17, 20, 2000, 0, 60, 950], label: 'm = 20，n = 2000，字串很長' },
];

// Subtask 3: m <= 26, n <= 100000, all sets different.
const s3 = [
  { params: [21, 18, 100000, 0, 100, 0], label: 'm = 18，n = 100000' },
  { params: [22, 18, 100000, 0, 40, 6], label: 'm = 18，n = 100000，四成有互補' },
  { params: [23, 26, 100000, 0, 100, 0], label: 'm = 26，n = 100000，全部成對' },
  { params: [24, 26, 100000, 0, 50, 30], label: 'm = 26，n = 100000，字母會重複' },
  { params: [25, 26, 100000, 0, 1, 10], label: 'm = 26，n = 100000，互補的很少' },
  { params: [26, 17, 100000, 0, 70, 3], label: 'm = 17，n = 100000，幾乎所有集合都出現' },
  { params: [27, 22, 99999, 0, 90, 12], label: 'm = 22，n = 99999' },
  { params: [28, 25, 100000, 0, 0, 5], label: 'm = 25，n = 100000，沒有互補的' },
];

// Subtask 4.
const s4 = [
  lit(28, ['ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'ab', 'bbaab']),
  lit(38, [LETTERS.slice(0, 31), LETTERS.slice(31), LETTERS.slice(0, 32), LETTERS.slice(32), 'l' + LETTERS.slice(31), LETTERS.slice(0, 31)]),   // character 32 is where 1 << k breaks
  lit(3, ['A', 'A', 'BC', 'CB', 'BBC', 'ABC', 'B']),     // 2 times 3
  { params: [31, 38, 500000, 1, 1, 0], label: 'm = 38，n = 500000，只有一種集合和它的互補（答案超過 int）' },
  { params: [32, 38, 500000, 1, 3, 0], label: 'm = 38，n = 500000，三種集合和它們的互補' },
  { params: [33, 38, 400000, 2, 2, 3], label: 'm = 38，n = 400000，差一個角色的很多' },
  { params: [34, 33, 500000, 1, 7, 0], label: 'm = 33，n = 500000' },
  { params: [35, 38, 300000, 0, 60, 8], label: 'm = 38，n = 300000，集合都不相同' },
  { params: [36, 27, 500000, 1, 20, 2], label: 'm = 27，n = 500000，二十種集合' },
  { params: [37, 5, 500000, 1, 30, 10], label: 'm = 5，n = 500000，集合的種類很少' },
  { params: [38, 38, 9000, 2, 50, 960], label: 'm = 38，n = 9000，字串很長' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 5, tests: s1 }, { points: 20, tests: s2 }, { points: 50, tests: s3 }, { points: 25, tests: s4 }] };
