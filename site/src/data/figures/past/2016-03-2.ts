// 圖解 for the editorial of 矩陣轉換 (2016-03-2).
import { GAP, grid, range } from '../../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../../lib/figures.ts';

// Sample 1 undone from the last operation back: the flip is undone by flipping
// again, the rotation by turning counterclockwise into t, one cell per frame.
// Left: a (columns 0-2), a gap, right: t (columns 4-5).
export const undo = (() => {
  let a: number[][] = [
    [6, 4, 2],
    [5, 3, 1],
  ];
  const ops = [0, 1];
  let rows = 2;
  let cols = 3;
  let t: (number | null)[][] = [];
  const W = 3; // width of the left part
  const picture = (showT: boolean): Cell[][] =>
    range(0, Math.max(rows, showT ? t.length : 0)).map((r) => [
      ...range(0, W).map((c) => (r < rows && c < cols ? a[r][c] : GAP)),
      GAP,
      ...range(0, 2).map((c) => (showT && r < t.length ? t[r][c] : GAP)),
    ]);
  const frames: GridFrame[] = [
    {
      g: picture(false),
      note: `B 是 ${rows} 列 ${cols} 行，操作依序是 ${ops.join(' ')}：${ops.map((o, i) => (i === 0 ? '先' : '再') + (o === 0 ? '旋轉' : '翻轉')).join('、')}。要倒著還原，從最後一個操作 k = ${ops.length - 1} 開始。`,
    },
  ];
  for (let k = ops.length - 1; k >= 0; k--) {
    if (ops[k] === 1) {
      const pairs: string[] = [];
      for (let i = 0; i < Math.floor(rows / 2); i++) {
        [a[i], a[rows - 1 - i]] = [a[rows - 1 - i], a[i]];
        pairs.push(`第 ${i} 列和第 ${rows - 1 - i} 列`);
      }
      const mark: Record<string, Mark> = {};
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) mark[`${r},${c}`] = 'cur';
      frames.push({
        g: picture(false),
        mark,
        note: `k = ${k}：操作 1 是翻轉，再翻轉一次就還原。rows / 2 = ${Math.floor(rows / 2)}，只要交換${pairs.join('、')}，a 變成 ${a.map((x) => x.join(' ')).join(' / ')}。`,
      });
    } else {
      t = range(0, cols).map(() => Array(rows).fill(null));
      const moved: [number, number][] = [];
      for (let i = 0; i < rows; i++)
        for (let j = 0; j < cols; j++) {
          const nr = cols - 1 - j;
          t[nr][i] = a[i][j];
          const mark: Record<string, Mark> = {};
          for (const [r, c] of moved) mark[`${r},${c}`] = 'dim';
          for (let r = 0; r < cols; r++) for (let c = 0; c < rows; c++) if (t[r][c] !== null) mark[`${r},${W + 1 + c}`] = 'done';
          mark[`${i},${j}`] = 'cur';
          mark[`${nr},${W + 1 + i}`] = 'cur';
          moved.push([i, j]);
          let note = `a[${i}][${j}] = ${a[i][j]} 搬到 t[${cols} − 1 − ${j}][${i}] = t[${nr}][${i}]。`;
          if (i === 0 && j === 0) note = `k = ${k}：操作 0 是旋轉，要逆時針轉回去，結果先寫進 ${cols} 列 ${rows} 行的 t。${note}`;
          if (i === rows - 1 && j === cols - 1) note += `a 最右邊一行（${a.map((x) => x[cols - 1]).join(' ')}）變成 t 最上面一列。`;
          frames.push({ g: picture(true), mark, note });
        }
      a = t.map((x) => x.map((v) => v as number));
      [rows, cols] = [cols, rows];
      t = [];
    }
  }
  const mark: Record<string, Mark> = {};
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) mark[`${r},${c}`] = 'done';
  frames.push({
    g: picture(false),
    mark,
    note: `t 複製回 a，rows、cols 對調成 ${rows}、${cols}。兩個操作都還原了，印出「${rows} ${cols}」和 ${a.map((x) => x.join(' ')).join(' / ')}，就是範例的輸出。`,
  });
  return grid('範例 1 倒著還原：左邊是 a，右邊是 t', frames, { rowNames: ['0', '1', '2'], colNames: ['0', '1', '2', '', '0', '1'] });
})();
