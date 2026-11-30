// 圖解 for 複雜度分析 (d/01-complexity).
import { grid, row } from '../../lib/figures.ts';
import type { BarsFig, Cell, GridFrame, Mark } from '../../lib/figures.ts';

export const growth: BarsFig = {
  kind: 'bars',
  caption: 'n = 200000 時大約要做幾次運算',
  log: true,
  items: [
    { label: 'O(log n)', value: 18, text: '約 18' },
    { label: 'O(n)', value: 2e5, text: '2 × 10⁵' },
    { label: 'O(n log n)', value: 3.6e6, text: '約 3.6 × 10⁶' },
    { label: '一秒大約', value: 1e8, text: '10⁸', mark: 'done' },
    { label: 'O(n²)', value: 4e10, text: '4 × 10¹⁰', mark: 'bad' },
  ],
  note: '長度用的是對數刻度，每長一段代表多 10 倍。O(n log n) 以下都遠低於一秒能做的 10⁸ 次；O(n²) 要 400 億次，大約 400 秒。',
};

// Maximum subarray sum in O(n): cur = max(a[i], cur + a[i]).
export const kadane = (() => {
  const a = [-2, 1, -3, 4, -1, 2, 1, -5];
  const curRow: Cell[] = [];
  const bestRow: Cell[] = [];
  let cur = 0;
  let best = a[0];
  const frames: GridFrame[] = [{ g: [a, [], []], note: 'cur 是「以目前這個數結尾的最大和」，從 0 開始；best 是到目前為止最大的，先設成 a[0]。' }];
  a.forEach((x, i) => {
    const join = cur + x;
    const restart = x > join;
    cur = Math.max(x, join);
    const better = cur > best;
    best = Math.max(best, cur);
    curRow.push(cur);
    bestRow.push(best);
    const mark: Record<string, Mark> = { [`0,${i}`]: 'cur', [`1,${i}`]: restart ? 'sel' : 'cur' };
    if (better) mark[`2,${i}`] = 'done';
    const how = restart
      ? `接在前面是 ${join}，不如從自己 ${x} 重新開始`
      : join === x
        ? `接在前面和從自己重新開始一樣，都是 ${x}`
        : `接在前面是 ${join}，比從自己重新開始的 ${x} 好`;
    frames.push({ g: [a, [...curRow], [...bestRow]], mark, note: `a[${i}] = ${x}：${how}，cur = ${cur}。${better ? `best 更新成 ${best}。` : `best 還是 ${best}。`}` });
  });
  frames[frames.length - 1].note += '答案是 6，就是 4 −1 2 1 這一段。';
  return grid('最大連續和：一個數只看一次', frames, { rowNames: ['a', 'cur', 'best'] });
})();

export const erase = row('藏起來的成本：刪掉最前面的元素', [
  { a: [7, 3, 9, 4, 6], mark: { 0: 'bad' }, note: 'v.erase(v.begin()) 要刪掉第一個 7……' },
  { a: [3, 9, 4, 6], mark: { 0: 'sel', 1: 'sel', 2: 'sel', 3: 'sel' }, note: '……後面的數全部要往前搬一格，才補得上空出來的位置。刪一次就要搬 n − 1 次，放在迴圈裡就變成 O(n²)。' },
  { a: [7, 3, 9, 4, 6], mark: { 0: 'dim' }, ptr: { head: 1 }, note: '改成用一個索引 head 指著「目前的第一個」：要刪掉第一個，只要 head++，一個數都不用搬。' },
]);
