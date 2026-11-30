// 圖解 for 二維陣列 (b/02-2d-arrays).
import { GAP, grid, marks, range } from '../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../lib/figures.ts';

const table: Cell[][] = [range(1, 4), range(5, 4), range(9, 4)];
export const sums = grid(
  '按列加總、按行加總',
  [
    { g: table, note: 'g 是 3 列 4 行的表格，g[r][c] 是第 r 列第 c 行。' },
    ...range(0, 3).map((r) => ({
      g: table,
      mark: marks(table, (_, rr) => (rr === r ? 'cur' : undefined)),
      note: `第 ${r} 列的總和：外層固定 r = ${r}，內層 c 從 0 跑到 3：${(table[r] as number[]).join(' + ')} = ${(table[r] as number[]).reduce((s, x) => s + x, 0)}。`,
    })),
    ...range(0, 4).map((col) => ({
      g: table,
      mark: marks(table, (_, _r, cc) => (cc === col ? 'sel' : undefined)),
      note: `第 ${col} 行的總和：兩層交換，外層固定 c = ${col}，內層 r 從 0 跑到 2：${table.map((rw) => rw[col]).join(' + ')} = ${table.reduce((s, rw) => s + (rw[col] as number), 0)}。`,
    })),
  ],
);

// Clockwise rotation of a 2 x 3 table: t[c][R - 1 - r] = g[r][c].
export const rotate = (() => {
  const g = [
    [1, 2, 3],
    [4, 5, 6],
  ];
  const R = 2;
  const C = 3;
  const t: Cell[][] = Array.from({ length: C }, () => Array(R).fill(null));
  // Left: g (columns 0-2), a gap, right: t (columns 4-5).
  const picture = (): Cell[][] => range(0, C).map((r) => [...(r < R ? g[r] : [GAP, GAP, GAP]), GAP, ...t[r]]);
  const frames: GridFrame[] = [{ g: picture(), note: '左邊是 g（2 列 3 行），右邊是轉好之後要放進去的 t（3 列 2 行），一開始是空的。' }];
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) {
      t[c][R - 1 - r] = g[r][c];
      frames.push({
        g: picture(),
        mark: { [`${r},${c}`]: 'cur', [`${c},${4 + R - 1 - r}`]: 'cur' },
        note: `g[${r}][${c}] = ${g[r][c]} 搬到 t[${c}][${R - 1 - r}]：新的列是原本的行 c = ${c}，新的行是 R − 1 − r = ${R - 1 - r}。`,
      });
    }
  frames[frames.length - 1].note += '原本最下面一列（4 5 6）變成了最左邊一行。';
  return grid('順時針轉 90 度：左邊是 g，右邊是 t', frames, { rowNames: ['0', '1', '2'], colNames: ['0', '1', '2', '', '0', '1'] });
})();

// Neighbours with direction arrays; the outer ring is outside the map.
export const dirs = (() => {
  const map = [
    [1, 2, 1],
    [4, 9, 3],
    [2, 5, 8],
  ];
  const g: Cell[][] = range(0, 5).map((r) => range(0, 5).map((c) => (r >= 1 && r <= 3 && c >= 1 && c <= 3 ? map[r - 1][c - 1] : null)));
  const ring = marks(g, (v) => (v === null ? 'dim' : undefined));
  const dr = [-1, 1, 0, 0];
  const dc = [0, 0, -1, 1];
  const names = ['上', '下', '左', '右'];
  const plus = (x: number, d: number) => (d < 0 ? `${x} − ${-d}` : `${x} + ${d}`);
  const frames: GridFrame[] = [];
  const look = (r: number, c: number, last: string) => {
    for (let d = 0; d < 4; d++) {
      const nr = r + dr[d];
      const nc = c + dc[d];
      const inside = nr >= 0 && nr < 3 && nc >= 0 && nc < 3;
      const mark: Record<string, Mark> = { ...ring, [`${r + 1},${c + 1}`]: 'cur', [`${nr + 1},${nc + 1}`]: inside ? 'sel' : 'bad' };
      let note = `d = ${d}，往${names[d]}：(${plus(r, dr[d])}, ${plus(c, dc[d])}) = (${nr}, ${nc})，`;
      note += inside ? `是 ${map[nr][nc]}。` : `已經超出 0 到 2，不在地圖裡，跳過。`;
      if (d === 0) note = `看第 ${r} 列第 ${c} 行的 ${map[r][c]}。${note}`;
      if (d === 3) note += last;
      frames.push({ g, mark, note });
    }
  };
  look(1, 1, '9 比四個鄰居都高。');
  look(2, 2, '右下角只有 2 個鄰居，8 比 3 和 5 都高，所以也算。');
  const labels = ['-1', '0', '1', '2', '3'];
  return grid('方向陣列 dr、dc 找上下左右', frames, { rowNames: labels, colNames: labels });
})();
