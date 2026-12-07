// 圖解 for the editorial of 機器人的路徑 (2019-06-2).
import { grid, marks } from '../../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../../lib/figures.ts';

// Sample 2 walked one cell per frame: the robot adds the cell, then looks at
// the four neighbours and goes to the smallest one it has not been to.
export const walk = (() => {
  const g = [
    [1, 2, 9],
    [8, 3, 7],
    [6, 5, 4],
  ];
  const n = 3;
  const m = 3;
  const dr = [-1, 1, 0, 0];
  const dc = [0, 0, -1, 1];
  const used = g.map((line) => line.map(() => false));
  let r = 0;
  let c = 0;
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if (g[i][j] < g[r][c]) [r, c] = [i, j];
  let sum = 0;
  const frames: GridFrame[] = [];
  for (let step = 0; ; step++) {
    used[r][c] = true;
    sum += g[r][c];
    const seen: number[] = [];
    const open: [number, number][] = [];
    let br = -1;
    let bc = -1;
    for (let k = 0; k < 4; k++) {
      const nr = r + dr[k];
      const nc = c + dc[k];
      if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
      if (used[nr][nc]) {
        seen.push(g[nr][nc]);
        continue;
      }
      open.push([nr, nc]);
      if (br === -1 || g[nr][nc] < g[br][bc]) [br, bc] = [nr, nc];
    }
    const mark: Record<string, Mark> = marks(g as Cell[][], (_, rr, cc) => (used[rr][cc] ? 'done' : undefined));
    for (const [rr, cc] of open) mark[`${rr},${cc}`] = 'sel';
    mark[`${r},${c}`] = 'cur';
    let note = step === 0 ? `讀地圖時記下最小的 ${g[r][c]} 在 (${r}, ${c})，從這裡出發，總和 ${sum}。` : `走到 (${r}, ${c})，加上 ${g[r][c]}，總和 ${sum}。`;
    const skipped = seen.length ? `${seen.join('、')} 走過了` : '';
    if (br === -1) {
      note += `鄰居 ${seen.join('、')} 都走過了，四個方向都不能走，停下來。`;
      const left = g.flat().filter((_, k) => !used[Math.floor(k / m)][k % m]);
      for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if (!used[i][j]) mark[`${i},${j}`] = 'dim';
      note += `${left.join(' 和 ')} 沒有走到，答案是 ${sum}。`;
      frames.push({ g: g as Cell[][], mark, note });
      break;
    }
    const pick = g[br][bc];
    if (open.length === 1) note += `${skipped ? `${skipped}，` : ''}沒走過的鄰居只剩 ${pick}，走到 (${br}, ${bc})。`;
    else note += `${skipped ? `${skipped}，跳過。` : ''}沒走過的鄰居是 ${open.map(([rr, cc]) => g[rr][cc]).join('、')}，最小的是 ${pick}，走到 (${br}, ${bc})。`;
    if (pick < g[r][c]) note += `${pick} 比現在的 ${g[r][c]} 小，一樣走過去。`;
    frames.push({ g: g as Cell[][], mark, note });
    r = br;
    c = bc;
  }
  return grid('範例 2：每一步走到沒走過的鄰居裡最小的', frames);
})();
