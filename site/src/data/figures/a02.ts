// 圖解 for 變數、輸入與算術 (a/02-variables).
import { MAIN, c, grid, marks, range, trace } from '../../lib/figures.ts';

export const box = trace(
  '= 是「把右邊的結果放進左邊」',
  c`int apples = 5;
cout << apples << "\n";
apples = apples + 3;
cout << apples << "\n";`,
  (t) => {
    let apples = 5;
    t.step(1, { apples }, '做出一個叫 apples 的盒子，放進 5。');
    t.print(apples, '\n');
    t.step(2, { apples }, '印出盒子裡的值：5。');
    apples = apples + 3;
    t.step(3, { apples }, '先算右邊：apples 現在是 5，5 + 3 = 8。再把 8 放回 apples，原本的 5 被換掉了。');
    t.print(apples, '\n');
    t.step(4, { apples }, '再印一次，這次是 8。');
  },
  { verify: { program: MAIN } },
);

const people = [range(1, 10), range(11, 10), range(21, 10), range(31, 10), range(41, 7)];
export const divmod = grid(
  '47 / 10 和 47 % 10',
  [
    {
      g: people,
      mark: marks(people, (_, r) => (r < 4 ? 'sel' : 'cur')),
      note: '把 47 個格子每 10 個排成一列：排滿了 4 列，所以 47 / 10 是 4；最後一列只有 7 個，所以 47 % 10 是 7。',
    },
  ],
  { rowNames: ['第 1 列', '第 2 列', '第 3 列', '第 4 列', '剩下'], colNames: Array(10).fill(''), width: 2.1 },
);
