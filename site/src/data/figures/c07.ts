// 圖解 for 枚舉 (c/07-enumeration).
import { grid, range } from '../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../lib/figures.ts';

// Every subset of {3, 5, 6} as a mask; the sum 9 needs 3 and 6.
export const masks = (() => {
  const a = [3, 5, 6];
  const S = 9;
  const g: Cell[][] = range(0, 8).map((m) => [(m >> 2) & 1, (m >> 1) & 1, m & 1, a.reduce((s, x, i) => s + ((m >> i) & 1 ? x : 0), 0)]);
  const mark: Record<string, Mark> = {};
  g.forEach((line, r) => {
    line.slice(0, 3).forEach((v, c) => {
      if (v === 1) mark[`${r},${c}`] = 'sel';
    });
    if (line[3] === S) mark[`${r},3`] = 'done';
  });
  return grid(
    '子集合：mask 的每一位代表選不選',
    [
      {
        g,
        mark,
        note: '每一列是一個 mask（0 到 7），第 i 位是 1 代表選了 a[i]：第 0 位是 3、第 1 位是 5、第 2 位是 6。8 列剛好是 2³ 種選法。總和是 9 的只有 mask 5（二進位 101）：選 3 和 6。',
      },
    ],
    { rowNames: range(0, 8).map((m) => `${m}（${m.toString(2).padStart(3, '0')}）`), colNames: ['選 6', '選 5', '選 3', '總和'], width: 3.2 },
  );
})();

// 4 queens: place row by row, skip attacked squares, back up at a dead end.
export const queens = (() => {
  const N = 4;
  const at: number[] = [];
  const frames: GridFrame[] = [];
  const attacked = (r: number, c: number) => at.some((qc, qr) => qc === c || qr + qc === r + c || qr - qc === r - c);
  const board = (extra: Record<string, Mark>, curCell?: [number, number]): GridFrame => {
    const g: Cell[][] = range(0, N).map((r) => range(0, N).map((c) => (at[r] === c ? 'Q' : null)));
    const mark: Record<string, Mark> = { ...extra };
    at.forEach((c, r) => (mark[`${r},${c}`] = 'done'));
    if (curCell) mark[`${curCell[0]},${curCell[1]}`] = 'cur';
    return { g, mark, note: '' };
  };
  let solved = false;
  const place = (r: number) => {
    if (r === N) {
      solved = true;
      return;
    }
    const bad: number[] = [];
    for (let c = 0; c < N && !solved; c++) {
      if (attacked(r, c)) {
        bad.push(c);
        continue;
      }
      at.push(c);
      const skip = bad.length ? `第 ${bad.join('、')} 行會被攻擊，直接跳過；` : '';
      frames.push({ ...board(Object.fromEntries(bad.map((b) => [`${r},${b}`, 'bad' as Mark])), [r, c]), note: `第 ${r} 列：${skip}放在第 ${c} 行。` });
      bad.length = 0;
      place(r + 1);
      if (solved) return;
      at.pop();
      frames.push({ ...board({}), note: `第 ${r} 列的皇后從第 ${c} 行拿走，試這一列後面的格子。` });
    }
    if (!solved) {
      const f = board(Object.fromEntries(bad.map((b) => [`${r},${b}`, 'bad' as Mark])));
      const why = bad.length === N ? '每一格都會被攻擊' : bad.length ? `剩下的第 ${bad.join('、')} 行都會被攻擊` : '後面已經沒有格子可以試';
      frames.push({ ...f, note: `第 ${r} 列${why}，這條路走不通，回到上一列。` });
    }
  };
  place(0);
  frames[frames.length - 1].note += '四個皇后都放好了，互相不會攻擊：找到一種放法。';
  return grid('4 皇后：會被攻擊的格子不用再往下試', frames);
})();
