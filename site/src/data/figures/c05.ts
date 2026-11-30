// 圖解 for 網格走訪 (c/05-grid).
import { grid, marks, range } from '../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../lib/figures.ts';

const table: Cell[][] = [range(1, 4), range(5, 4), range(9, 4)];

// Spiral: turn right at the edge or at a cell already walked.
export const spiral = (() => {
  const R = 3;
  const C = 4;
  const dr = [0, 1, 0, -1];
  const dc = [1, 0, -1, 0];
  const name = ['右', '下', '左', '上'];
  const seen = table.map((line) => line.map(() => false));
  const frames: GridFrame[] = [];
  let r = 0;
  let c = 0;
  let d = 0;
  for (let k = 0; k < R * C; k++) {
    seen[r][c] = true;
    const mark: Record<string, Mark> = marks(table, (_, rr, cc) => (seen[rr][cc] ? 'done' : undefined));
    mark[`${r},${c}`] = 'cur';
    let note = `第 ${k + 1} 步：印出 ${table[r][c]}。`;
    let nr = r + dr[d];
    let nc = c + dc[d];
    if (k < R * C - 1) {
      if (nr < 0 || nr >= R || nc < 0 || nc >= C || seen[nr][nc]) {
        const why = nr < 0 || nr >= R || nc < 0 || nc >= C ? '邊界' : '走過的格子';
        d = (d + 1) % 4;
        note += `往前是${why}，右轉，改往${name[d]}走。`;
        nr = r + dr[d];
        nc = c + dc[d];
      } else note += `繼續往${name[d]}走。`;
    } else note += '12 格都走完了。';
    frames.push({ g: table, mark, note });
    r = nr;
    c = nc;
  }
  return grid('螺旋走訪：碰到邊界或走過的格子就右轉', frames);
})();

export const diagonal = grid(
  '斜線走訪：同一條「/」斜線上 r + c 都一樣',
  range(0, 6).map((s) => ({
    g: table,
    mark: marks(table, (_, r, c) => (r + c === s ? 'cur' : r + c < s ? 'done' : undefined)),
    note: `s = ${s}：r + c = ${s} 的格子是 ${range(0, 3)
      .filter((r) => s - r >= 0 && s - r < 4)
      .map((r) => `(${r}, ${s - r})`)
      .join('、')}。`,
  })),
);

// A ball bouncing in a 4 x 5 box from (0, 0), 10 steps.
export const bounce = (() => {
  const R = 4;
  const C = 5;
  let r = 0;
  let c = 0;
  let vr = 1;
  let vc = 1;
  const trail: Cell[][] = range(0, R).map(() => Array(C).fill(null));
  trail[0][0] = 0;
  const frames: GridFrame[] = [{ g: trail.map((x) => [...x]), mark: { '0,0': 'cur' }, note: '球從 (0, 0) 出發，每一步列加 vr、行加 vc，一開始 vr = 1、vc = 1，往右下走。格子裡的數字是第幾步到這裡。' }];
  for (let i = 1; i <= 10; i++) {
    const hits: string[] = [];
    if (r + vr < 0 || r + vr >= R) {
      vr = -vr;
      hits.push(`撞到${vr < 0 ? '下面' : '上面'}的牆，vr 變成 ${vr}`);
    }
    if (c + vc < 0 || c + vc >= C) {
      vc = -vc;
      hits.push(`撞到${vc < 0 ? '右邊' : '左邊'}的牆，vc 變成 ${vc}`);
    }
    r += vr;
    c += vc;
    trail[r][c] = i;
    const mark: Record<string, Mark> = marks(trail, (v) => (v !== null ? 'done' : undefined));
    mark[`${r},${c}`] = 'cur';
    frames.push({ g: trail.map((x) => [...x]), mark, note: `第 ${i} 步：${hits.length ? `${hits.join('；')}。` : ''}走到 (${r}, ${c})。` });
  }
  return grid('撞牆反彈：列和行的方向分開處理', frames);
})();

const ids: Cell[][] = range(0, 3).map((r) => range(0, 4).map((c) => r * 4 + c));
export const cellId = grid(
  '座標換成編號：id = r × C + c（C = 4）',
  [
    { g: ids, note: '每一格的編號是 r × 4 + c，從左上角的 0 一路編到右下角的 11。' },
    { g: ids, mark: { '2,1': 'cur' }, note: '(2, 1) 的編號是 2 × 4 + 1 = 9。反過來，9 / 4 = 2 是列，9 % 4 = 1 是行。' },
  ],
);
