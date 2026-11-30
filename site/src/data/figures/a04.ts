// 圖解 for 迴圈 (a/04-loops).
import { MAIN, c, grid, marks, range, trace } from '../../lib/figures.ts';
import type { Mark } from '../../lib/figures.ts';

export const forSum = trace(
  'for 迴圈一步一步跑（輸入 3）',
  c`int n;
cin >> n;
int sum = 0;
for (int i = 1; i <= n; i++) {
    sum += i;
}
cout << sum << "\n";`,
  (t) => {
    const n = 3;
    t.step(2, { n }, '讀進 n = 3。');
    let sum = 0;
    t.step(3, { n, sum }, 'sum 從 0 開始。');
    for (let i = 1; ; i++) {
      const ok = i <= n;
      t.step(
        4,
        { n, sum, i },
        i === 1
          ? '起始：i = 1，只做這一次。接著檢查條件 1 <= 3，成立，進入迴圈。'
          : `一輪做完，先更新 i++，i 變成 ${i}，再檢查 ${i} <= 3：${ok ? '成立，再做一輪。' : '不成立，迴圈結束。'}`,
      );
      if (!ok) break;
      sum += i;
      t.step(5, { n, sum, i }, `sum += i：${sum - i} + ${i} = ${sum}。`);
    }
    t.print(sum, '\n');
    t.step(7, { n, sum, i: undefined }, '離開迴圈，印出 6。i 是在 for 裡面宣告的，離開迴圈就不能用了。');
  },
  { stdin: '3\n', verify: { program: MAIN } },
);

export const readAndCount = trace(
  '一邊讀一邊算總和和最大值（輸入 4 個數）',
  c`int n;
cin >> n;
int total = 0, best = 0;
for (int i = 0; i < n; i++) {
    int x;
    cin >> x;
    total += x;
    if (i == 0 || x > best) {
        best = x;
    }
}
cout << "總和 " << total << "\n";
cout << "最大 " << best << "\n";`,
  (t) => {
    const xs = [3, 9, 2, 7];
    const n = xs.length;
    t.step(2, { n }, `讀進 n = ${n}，接下來要讀 ${n} 個數。`);
    let total = 0;
    let best = 0;
    t.step(3, { n, total, best }, 'total 和 best 先設成 0。');
    for (let i = 0; i < n; i++) {
      const x = xs[i];
      t.step(6, { n, total, best, i, x }, `第 ${i + 1} 輪（i = ${i}）：讀進 x = ${x}。`);
      total += x;
      t.step(7, { n, total, best, i, x }, `total 加上 ${x}，變成 ${total}。`);
      if (i === 0 || x > best) {
        const why = i === 0 ? 'i == 0，這是第一個數' : `${x} 比 best = ${best} 大`;
        best = x;
        t.step(9, { n, total, best, i, x }, `${why}，best 換成 ${x}。`);
      } else {
        t.step(8, { n, total, best, i, x }, `${x} 沒有比 best = ${best} 大，條件不成立，best 不變。`);
      }
    }
    t.print('總和 ', total, '\n');
    t.step(12, { n, total, best }, `讀完 ${n} 個數，印出總和 ${total}。`);
    t.print('最大 ', best, '\n');
    t.step(13, { n, total, best }, `印出最大值 ${best}。`);
  },
  { stdin: '4\n3 9 2 7\n', verify: { program: MAIN } },
);

// i from 1 to 20: continue skips non-multiples of 3, break stops at 12.
const nums = [range(1, 10), range(11, 10)];
const jumpMark = (i: number): Mark => (i > 12 ? 'bad' : i === 12 ? 'cur' : i % 3 !== 0 ? 'dim' : 'done');
export const jump = grid(
  'continue 和 break（i 從 1 數到 20）',
  [
    {
      g: nums,
      mark: marks(nums, (v) => jumpMark(Number(v))),
      note: '虛線的數不是 3 的倍數，被 continue 跳過，什麼都沒印。綠色的 3、6、9 印出來了。12 印出來之後，因為它也是 4 的倍數，遇到 break，整個迴圈結束，劃掉的 13 到 20 根本沒有輪到。',
    },
  ],
  { index: false, width: 2.3 },
);
