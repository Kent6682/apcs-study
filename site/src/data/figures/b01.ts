// 圖解 for 一維陣列 (b/01-arrays).
import { MAIN, c, row, trace } from '../../lib/figures.ts';
import type { Mark, RowFrame } from '../../lib/figures.ts';

// Two passes over 4 9 2 9 5 9 1: find the maximum, then print where it is.
export const twoPass = (() => {
  const a = [4, 9, 2, 9, 5, 9, 1];
  const best = Math.max(...a);
  const frames: RowFrame[] = [
    {
      a,
      mark: Object.fromEntries(a.map((_, i) => [i, 'sel' as Mark])),
      note: `第一次走訪：從 a[0] 看到 a[${a.length - 1}]，找出最大值 best = ${best}。這時還不知道 ${best} 出現在哪些位置。`,
    },
  ];
  const found: number[] = [];
  a.forEach((v, i) => {
    const mark: Record<number, Mark> = Object.fromEntries(found.map((j) => [j, 'done' as Mark]));
    if (v === best) {
      found.push(i);
      mark[i] = 'done';
    } else mark[i] = 'cur';
    frames.push({
      a,
      mark,
      ptr: { i },
      note:
        v === best
          ? `第二次走訪，i = ${i}：a[${i}] = ${v} 等於最大值，印出位置 i + 1 = ${i + 1}。`
          : `第二次走訪，i = ${i}：a[${i}] = ${v} 不是最大值，不印。`,
    });
  });
  frames[frames.length - 1].note += `印出的位置是 ${found.map((j) => j + 1).join(' ')}。`;
  return row('走訪兩次：先找最大值，再找它在哪裡', frames);
})();

export const count = trace(
  '計數陣列：cnt[x]++（擲 6 次骰子）',
  c`int n;
cin >> n;
int cnt[7] = {};
for (int i = 0; i < n; i++) {
    int x;
    cin >> x;
    cnt[x]++;
}
for (int f = 1; f <= 6; f++) cout << cnt[f] << " ";`,
  (t) => {
    const xs = [3, 6, 2, 6, 1, 6];
    t.step(2, { n: xs.length }, `讀進 n = ${xs.length}。`);
    const cnt = Array(7).fill(0);
    t.step(3, { n: xs.length, cnt }, 'cnt[0] 到 cnt[6] 全部是 0。cnt[0] 不會用到。');
    xs.forEach((x, i) => {
      t.step(6, { n: xs.length, cnt, i, x }, `讀進 x = ${x}。`);
      cnt[x]++;
      t.step(7, { n: xs.length, cnt, i, x }, `cnt[${x}]++：點數 ${x} 出現的次數變成 ${cnt[x]}。`, { cnt: [x] });
    });
    for (let f = 1; f <= 6; f++) t.print(cnt[f], ' ');
    t.step(9, { n: xs.length, cnt }, '依序印出 cnt[1] 到 cnt[6]：6 點出現最多次，3 次。');
  },
  { stdin: '6\n3 6 2 6 1 6\n', verify: { program: MAIN } },
);

// Longest run of rising days in 3 5 7 2 4 6 8 1.
export const run = (() => {
  const a = [3, 5, 7, 2, 4, 6, 8, 1];
  let r = 1;
  let longest = 1;
  const frames: RowFrame[] = [{ a, mark: { 0: 'cur' }, ptr: { i: 0 }, note: 'run = 1、longest = 1：第 0 天自己算連續 1 天。' }];
  for (let i = 1; i < a.length; i++) {
    const up = a[i] > a[i - 1];
    r = up ? r + 1 : 1;
    longest = Math.max(longest, r);
    frames.push({
      a,
      mark: { [i - 1]: 'sel', [i]: up ? 'cur' : 'bad' },
      ptr: { 'i-1': i - 1, i },
      note: up
        ? `a[${i}] = ${a[i]} 比前一天 ${a[i - 1]} 高，run 加 1 變成 ${r}。longest = ${longest}。`
        : `a[${i}] = ${a[i]} 沒有比前一天 ${a[i - 1]} 高，run 重新從 1 開始。longest 還是 ${longest}。`,
    });
  }
  frames[frames.length - 1].note += '最長連續上升 4 天：2 4 6 8。';
  return row('和前一個數比較：i 從 1 開始', frames);
})();

export const offByOne = row('存的位置和印的位置不一致', [
  { a: [0, 7, 8, 9], mark: { 0: 'dim', 1: 'done', 2: 'done', 3: 'done' }, note: '讀的時候存在 a[1] 到 a[3]。a[0] 從來沒有存過東西，陣列開在 main 外面，所以是 0。' },
  { a: [0, 7, 8, 9], mark: { 0: 'bad', 1: 'cur', 2: 'cur', 3: 'dim' }, note: '印的時候卻是 a[0] 到 a[2]：先印出沒存過的 0，最後的 9 沒有印到。' },
]);
