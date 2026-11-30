// 圖解 for 巢狀迴圈 (a/05-nested-loops).
import { grid, marks, range } from '../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../lib/figures.ts';

// r = 3, c = 4: the order in which the stars appear.
const R = 3;
const C = 4;
const starFrames: GridFrame[] = [];
{
  const g: Cell[][] = Array.from({ length: R }, () => Array(C).fill(null));
  const done = new Set<number>();
  for (let i = 1; i <= R; i++) {
    for (let j = 1; j <= C; j++) {
      g[i - 1][j - 1] = '*';
      const mark: Record<string, Mark> = marks(g, (_, r) => (done.has(r) ? 'done' : undefined));
      mark[`${i - 1},${j - 1}`] = 'cur';
      starFrames.push({
        g: g.map((row) => [...row]),
        mark,
        note: j === 1 ? `外層 i = ${i}，進入內層，j 從 1 重新開始：印出第 ${i} 列的第 1 個星號。` : `i = ${i}，j = ${j}：印出這一列的第 ${j} 個星號。`,
      });
    }
    done.add(i - 1);
    starFrames.push({
      g: g.map((row) => [...row]),
      mark: marks(g, (_, r) => (done.has(r) ? 'done' : undefined)),
      note:
        i < R
          ? `j 變成 ${C + 1}，j <= ${C} 不成立，內層結束。印出換行，第 ${i} 列完成，回到外層讓 i 變成 ${i + 1}。`
          : `第 ${R} 列也印完並換行。i 變成 ${R + 1}，外層也結束了，一共印了 ${R} × ${C} = ${R * C} 個星號。`,
    });
  }
}
const rowNames = (n: number) => range(1, n).map((i) => `i = ${i}`);
const colNames = (n: number) => range(1, n).map((j) => `j = ${j}`);

export const stars = grid('外層每跑一輪，內層從頭跑完一遍（r = 3，c = 4）', starFrames, { rowNames: rowNames(R), colNames: colNames(C), width: 3.2 });

const tri: Cell[][] = range(1, 4).map((i) => range(1, 4).map((j) => (j <= i ? '*' : null)));
export const triangle = grid(
  '內層寫成 j <= i',
  [
    {
      g: tri,
      mark: marks(tri, (v) => (v === null ? 'dim' : undefined)),
      note: '第 i 列的內層只跑到 j = i：第 1 列印 1 個，第 2 列印 2 個……虛線的格子是內層沒有跑到的地方。',
    },
  ],
  { rowNames: rowNames(4), colNames: colNames(4), width: 3.2 },
);

const sums: Cell[][] = range(1, 6).map((i) => range(1, 6).map((j) => i + j));
export const dice = grid(
  '兩顆骰子點數和是 7 的擲法',
  [
    {
      g: sums,
      mark: marks(sums, (v) => (v === 7 ? 'done' : undefined)),
      note: '每一格是 i + j：列是第一顆骰子 i，行是第二顆骰子 j。分先後時，兩層都從 1 跑到 6，和是 7 的有 6 格。',
    },
    {
      g: sums,
      mark: marks(sums, (v, r, c) => (c < r ? 'dim' : v === 7 ? 'done' : undefined)),
      note: '不分先後時，內層從 j = i 開始，對角線左下方的格子根本不會跑到。剩下和是 7 的只有 3 格：(1, 6)、(2, 5)、(3, 4)，每一組只數到一次。',
    },
  ],
  { rowNames: rowNames(6), colNames: colNames(6), width: 3.2 },
);
