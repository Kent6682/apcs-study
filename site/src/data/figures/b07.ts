// 圖解 for 排序 sort (b/07-sort).
import { grid, row } from '../../lib/figures.ts';
import type { BarsFig } from '../../lib/figures.ts';

export const afterSort = row('排好之後，很多問題變簡單', [
  { a: [8, 3, 8, 1, 9, 3, 3], note: '排序前：8 3 8 1 9 3 3。' },
  { a: [1, 3, 3, 3, 8, 8, 9], mark: { 0: 'sel', 6: 'sel', 3: 'cur' }, note: 'sort 之後：最小的 v[0] = 1 和最大的 v[6] = 9 在頭尾，中位數在正中間 v[7 / 2] = v[3] = 3。相同的數排在一起。' },
  { a: [1, 3, 8, 9, null, null, null], mark: { 0: 'done', 1: 'done', 2: 'done', 3: 'done', 4: 'dim', 5: 'dim', 6: 'dim' }, ptr: { 'unique 回傳': 4 }, note: 'unique 把不重複的 1 3 8 9 移到前面，回傳第 4 格的位置。後面那一段的內容沒有用處。' },
  { a: [1, 3, 8, 9], mark: { 0: 'done', 1: 'done', 2: 'done', 3: 'done' }, note: 'erase 把後面那一段刪掉，剩下 4 個不同的數。' },
]);

export const pairs = grid(
  'pair 先比 first，一樣再比 second',
  [
    {
      g: [
        [-80, -95, -80, -60, -95],
        [1, 2, 3, 4, 5],
      ],
      note: '每個人存成 (−分數, 編號)。分數取負號，是為了讓分數高的排到前面。',
    },
    {
      g: [
        [-95, -95, -80, -80, -60],
        [2, 5, 1, 3, 4],
      ],
      mark: { '0,0': 'cur', '0,1': 'cur', '1,0': 'sel', '1,1': 'sel' },
      note: 'sort 先比 first：−95 最小，排在最前面，也就是 95 分的排最前。兩個都是 −95 時再比 second，編號 2 比 5 小，排前面。',
    },
    {
      g: [
        [-95, -95, -80, -80, -60],
        [2, 5, 1, 3, 4],
      ],
      mark: { '0,2': 'cur', '0,3': 'cur', '1,2': 'sel', '1,3': 'sel' },
      note: '80 分的兩個人也一樣：first 相同，編號 1 排在 3 前面。印的時候把 first 的負號再拿掉：2 95、5 95、1 80、3 80、4 60。',
    },
  ],
  { rowNames: ['first', 'second'] },
);

export const speed: BarsFig = {
  kind: 'bars',
  caption: 'n = 200000 時要比較幾次',
  log: true,
  items: [
    { label: 'sort：n log n', value: 3.6e6, text: '約 3.6 × 10⁶' },
    { label: '一秒大約', value: 1e8, text: '10⁸', mark: 'done' },
    { label: '兩層迴圈：n²', value: 4e10, text: '4 × 10¹⁰', mark: 'bad' },
  ],
  note: '長度用的是對數刻度，每長一段代表多 10 倍。sort 一瞬間就排好；自己寫兩層迴圈要比 400 億次，遠遠超過時間限制。',
};
