// 圖解 for 邏輯運算與位元運算 (a/07-bitwise).
import { MAIN, c, grid, marks, row, trace } from '../../lib/figures.ts';
import type { Cell } from '../../lib/figures.ts';

const bin = (x: number, w: number) => x.toString(2).padStart(w, '0').split('').map(Number);

const b13: Cell[][] = [
  [8, 4, 2, 1],
  bin(13, 4),
];
export const bits13 = grid(
  '13 的二進位',
  [
    {
      g: b13,
      mark: marks(b13, (v, r, col) => (b13[1][col] === 1 ? (r === 1 ? 'done' : 'sel') : undefined)),
      note: '從右邊數來第 k 位代表 2 的 k 次方。13 的二進位是 1101：把是 1 的那幾位代表的數加起來，8 + 4 + 1 = 13。',
    },
  ],
  { rowNames: ['代表', '13'], colNames: ['第 3 位', '第 2 位', '第 1 位', '第 0 位'], width: 3.4 },
);

const A = bin(12, 4);
const B = bin(10, 4);
const opFrame = (name: string, value: number, both: (x: number, y: number) => number, note: string) => {
  const res = A.map((x, i) => both(x, B[i]));
  const g: Cell[][] = [A, B, res];
  return {
    g,
    rowNames: ['a = 12', 'b = 10', `${name} = ${value}`],
    mark: marks(g, (v, r) => (r === 2 && v === 1 ? 'done' : undefined)),
    note,
  };
};
export const ops = grid(
  '一位一位運算：12 和 10',
  [
    opFrame('a & b', 12 & 10, (x, y) => x & y, 'AND：同一位上兩個都是 1，結果才是 1。只有最左邊那一位兩個都是 1，結果是 1000，也就是 8。'),
    opFrame('a | b', 12 | 10, (x, y) => x | y, 'OR：同一位上有一個是 1，結果就是 1。只有最右邊那一位兩個都是 0，結果是 1110，也就是 14。'),
    opFrame('a ^ b', 12 ^ 10, (x, y) => x ^ y, 'XOR：同一位上兩個不一樣，結果才是 1。最左邊兩個都是 1、最右邊兩個都是 0，這兩位是 0，結果是 0110，也就是 6。'),
  ],
  { colNames: ['8', '4', '2', '1'] },
);

const pos = ['7', '6', '5', '4', '3', '2', '1', '0'];
export const shift = row(
  '左移和右移',
  [
    { a: bin(12, 8), note: '12 寫成 8 位的二進位是 00001100。' },
    { a: bin(12 << 2, 8), mark: { 6: 'sel', 7: 'sel' }, note: '12 << 2：每一位往左移 2 格，右邊補上 0，得到 110000，也就是 48 = 12 × 4。' },
    { a: bin(12 >> 2, 8), mark: { 0: 'sel', 1: 'sel' }, note: '12 >> 2：每一位往右移 2 格，原本最右邊的兩位 00 被丟掉，左邊補 0，得到 11，也就是 3 = 12 / 4。' },
  ],
  { colNames: pos },
);

export const xorAll = trace(
  '出現兩次的數互相抵消（輸入 4 9 3 9 4）',
  c`int n;
cin >> n;
int x = 0;
for (int i = 0; i < n; i++) {
    int v;
    cin >> v;
    x ^= v;
}
cout << x << "\n";`,
  (t) => {
    const vs = [4, 9, 3, 9, 4];
    const b = (k: number) => k.toString(2).padStart(4, '0');
    t.step(2, { n: 5 }, '讀進 n = 5。');
    let x = 0;
    t.step(3, { n: 5, x }, 'x 從 0 開始。');
    vs.forEach((v, i) => {
      t.step(6, { n: 5, x, i, v }, `讀進 v = ${v}（二進位 ${b(v)}）。`);
      const before = x;
      x ^= v;
      t.step(7, { n: 5, x, i, v }, `x ^= v：${b(before)} ^ ${b(v)} = ${b(x)}，也就是 ${x}。`);
    });
    t.print(x, '\n');
    t.step(9, { n: 5, x }, '印出 3。順序不影響 XOR 的結果，可以想成 4 ^ 4 ^ 9 ^ 9 ^ 3：兩個 4 抵消成 0，兩個 9 也抵消，剩下 3。');
  },
  { stdin: '5\n4 9 3 9 4\n', verify: { program: MAIN } },
);
