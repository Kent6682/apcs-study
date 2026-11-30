// 圖解 for 背包與最長遞增子序列 (d/05-dp-classic).
import { grid, range, row } from '../../lib/figures.ts';
import type { Cell, GridFrame, Mark, RowFrame } from '../../lib/figures.ts';

// 0/1 knapsack: items (weight, value) = (1, 1), (3, 4), (4, 5), (5, 7), capacity 7.
export const knapsack = (() => {
  const items: [number, number][] = [
    [1, 1],
    [3, 4],
    [4, 5],
    [5, 7],
  ];
  const W = 7;
  const dp: number[][] = [Array(W + 1).fill(0)];
  const table = (rows: number): Cell[][] => range(0, items.length + 1).map((i) => (i < rows ? dp[i] : Array(W + 1).fill(null)));
  const frames: GridFrame[] = [{ g: table(1), note: 'dp[i][c]：只考慮前 i 件、容量是 c 時的最大價值。第 0 列沒有東西可以拿，全是 0。' }];
  items.forEach(([w, v], k) => {
    const i = k + 1;
    const took: number[] = [];
    dp.push(
      range(0, W + 1).map((c) => {
        const skip = dp[i - 1][c];
        if (c < w) return skip;
        const take = dp[i - 1][c - w] + v;
        if (take > skip) took.push(c);
        return Math.max(skip, take);
      }),
    );
    const mark: Record<string, Mark> = Object.fromEntries(took.map((c) => [`${i},${c}`, 'cur' as Mark]));
    frames.push({ g: table(i + 1), mark, note: `第 ${i} 件（重量 ${w}、價值 ${v}）：容量 c ≥ ${w} 時，比較不拿的 dp[${i - 1}][c] 和拿的 dp[${i - 1}][c − ${w}] + ${v}，取大的。黃色是拿了比較好的格子。` });
    if (i === 3) {
      frames.push({
        g: table(i + 1),
        mark: { '2,7': 'sel', '2,3': 'sel', '3,7': 'cur' },
        note: `例如 dp[3][7]：不拿是 dp[2][7] = ${dp[2][7]}；拿就要先留出重量 4，是 dp[2][3] + 5 = ${dp[2][3]} + 5 = ${dp[2][3] + 5}。取大的 ${dp[3][7]}。`,
      });
    }
  });
  frames.push({ g: table(items.length + 1), mark: { [`4,${W}`]: 'done' }, note: `答案是 dp[4][7] = ${dp[4][W]}：拿第 2 件和第 3 件，重量 3 + 4 = 7，價值 4 + 5 = 9。` });
  return grid('0/1 背包：一列一列填表', frames, { rowNames: ['0 件', '第 1 件 (1, 1)', '第 2 件 (3, 4)', '第 3 件 (4, 5)', '第 4 件 (5, 7)'] });
})();

// One item (weight 2, value 3), capacity 6: why the 1-D loop runs from big to small.
export const direction = row(
  '一維背包：容量要由大到小',
  [
    { a: [0, 0, 0, 0, 0, 0, 0], note: '只有一件東西：重量 2、價值 3。dp[c] 是容量 c 時的最大價值，一開始全是 0。' },
    { a: [0, 0, 3, 3, 6, 0, 0], mark: { 2: 'bad', 4: 'cur' }, note: '如果容量由小到大更新：算 dp[4] = dp[2] + 3 時，dp[2] 已經放過這件東西了，再放一次就變成同一件拿了兩次。' },
    { a: [0, 0, 3, 3, 6, 6, 9], mark: { 6: 'bad' }, note: '一路更新下去，dp[6] = 9：同一件東西被拿了三次。' },
    { a: [0, 0, 3, 3, 3, 3, 3], mark: { 6: 'done' }, note: '容量由大到小更新：算 dp[6] 時 dp[4] 還是舊的 0，每個容量最多只放一次，dp[6] = 3，才是正確的 0/1 背包。' },
  ],
  { colNames: range(0, 7).map(String) },
);

// LIS in O(n log n): tails[k] is the smallest end of an increasing run of length k + 1.
export const lis = (() => {
  const a = [10, 9, 2, 5, 3, 7, 101, 18];
  const tails: number[] = [];
  const frames: RowFrame[] = [];
  for (const x of a) {
    let pos = tails.findIndex((t) => t >= x);
    let note: string;
    if (pos === -1) {
      tails.push(x);
      pos = tails.length - 1;
      note = `x = ${x}：比每個結尾都大，可以接在最長的那一串後面，tails 變長一格，長度 ${tails.length}。`;
    } else {
      const old = tails[pos];
      tails[pos] = x;
      note = `x = ${x}：第一個 ≥ ${x} 的結尾是 tails[${pos}] = ${old}，換成 ${x}。長度 ${pos + 1} 的子序列結尾變小了，後面比較容易接上。`;
    }
    frames.push({ a: [...tails], mark: { [pos]: pos === tails.length - 1 && note.includes('變長') ? 'done' : 'cur' }, note });
  }
  frames[frames.length - 1].note += `最後 tails 的長度 ${tails.length} 就是答案。tails 本身不一定是真正的子序列。`;
  return row('最長遞增子序列：tails 加二分搜（10 9 2 5 3 7 101 18）', frames);
})();
