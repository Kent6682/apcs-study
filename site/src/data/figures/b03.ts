// 圖解 for 字元與 ASCII (b/03-chars).
import { grid, marks, range, row } from '../../lib/figures.ts';
import type { Cell } from '../../lib/figures.ts';

const digits: Cell[][] = [range(0, 10).map((k) => `'${k}'`), range(48, 10), range(0, 10)];
const letters: Cell[][] = [range(0, 10).map((k) => `'${String.fromCharCode(97 + k)}'`), range(97, 10), range(0, 10)];
export const ascii = grid(
  '字元其實是整數',
  [
    {
      g: digits,
      rowNames: ['字元', '編碼', "c - '0'"],
      mark: marks(digits, (_, r) => (r === 2 ? 'sel' : undefined)),
      note: "數字字元 '0' 到 '9' 的編碼是連續的 48 到 57。減掉 '0'（48），剛好得到這個數字的值。",
    },
    {
      g: letters,
      rowNames: ['字元', '編碼', "c - 'a'"],
      mark: marks(letters, (_, r) => (r === 2 ? 'sel' : undefined)),
      note: "小寫字母也是連續的（這裡只畫到 'j'，一直到 'z' 的 122 都一樣）。c − 'a' 是字母的位置，a 是 0；反過來，'a' + k 是第 k 個字母。",
    },
  ],
  { colNames: Array(10).fill('') },
);

// Moving letters 3 places forward wraps from z back to a.
const tail = ['u', 'v', 'w', 'x', 'y', 'z', 'a', 'b', 'c'];
export const caesar = row(
  '往後移 3 個字母：z 的後面繞回 a',
  [
    { a: tail, mark: { 3: 'cur' }, note: "'x' − 'a' = 23，x 是第 23 個字母（從 0 開始數）。要往後移 3 個……" },
    { a: tail, mark: { 3: 'cur', 4: 'sel', 5: 'sel' }, note: '23 + 3 = 26，可是最後一個字母 z 的位置是 25，已經沒有第 26 個了。' },
    { a: tail, mark: { 3: 'cur', 6: 'done' }, note: "26 % 26 = 0，繞回第 0 個字母。再加上 'a' 換回字母：x 變成 a。" },
    { a: tail, mark: { 3: 'cur', 4: 'cur', 5: 'cur', 6: 'done', 7: 'done', 8: 'done' }, note: '同樣地，y（24）變成 (24 + 3) % 26 = 1 的 b，z（25）變成 2 的 c。所以 xyz 變成 abc。' },
  ],
  { colNames: ['20', '21', '22', '23', '24', '25', '0', '1', '2'] },
);
