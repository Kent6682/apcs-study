// 圖解 for the editorial of 蜜蜂觀察 (2024-01-2).
import { grid, marks, range } from '../../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../../lib/figures.ts';

// Sample 2, one step per frame. The faded ring around the hive is outside it,
// so a step that would leave the hive has a cell to point at.
export const bee = (() => {
  const hive = ['xyz', 'XYZ', 'xYz'];
  const m = hive.length;
  const n = hive[0].length;
  const steps = [3, 0, 0, 1, 2];
  const dr = [-1, 0, 1, 1, 0, -1];
  const dc = [0, 1, 1, 0, -1, -1];
  const name = ['右上', '右', '右下', '左下', '左', '左上'];
  // Hive cell (r, c) is drawn at (r + 1, c + 1).
  const g: Cell[][] = range(-1, m + 2).map((r) => range(-1, n + 2).map((c) => (r >= 0 && r < m && c >= 0 && c < n ? hive[r][c] : null)));
  const ring = marks(g, (v) => (v === null ? 'dim' : undefined));
  const visited = new Set<string>();
  const seen = new Set<string>();
  let r = m - 1;
  let c = 0;
  let path = '';
  const sign = (x: number) => (x < 0 ? `− ${-x}` : `+ ${x}`);
  const view = (target?: [number, number], out?: boolean): Record<string, Mark> => {
    const mark: Record<string, Mark> = { ...ring };
    for (const key of visited) mark[key] = 'done';
    if (target) mark[`${target[0] + 1},${target[1] + 1}`] = out ? 'bad' : 'sel';
    mark[`${r + 1},${c + 1}`] = 'cur';
    return mark;
  };
  const frames: GridFrame[] = [{ g, mark: view(), note: `起點是左下角 (${r}, ${c})。出發時這一格不記，路徑是空的。` }];
  steps.forEach((d, i) => {
    const nr = r + dr[d];
    const nc = c + dc[d];
    const inside = nr >= 0 && nr < m && nc >= 0 && nc < n;
    let note = `第 ${i + 1} 步，方向 ${d}（${name[d]}）：(${r} ${sign(dr[d])}, ${c} ${sign(dc[d])}) = (${nr}, ${nc})，`;
    let mark: Record<string, Mark>;
    if (inside) {
      r = nr;
      c = nc;
      visited.add(`${r + 1},${c + 1}`);
      mark = view();
      note += `在蜂巢裡，移過去。`;
    } else {
      visited.add(`${r + 1},${c + 1}`);
      mark = view([nr, nc], true);
      note += `超出蜂巢，留在原地。`;
    }
    const ch = hive[r][c];
    path += ch;
    const fresh = !seen.has(ch);
    seen.add(ch);
    note += `記下 ${ch}，路徑是 ${path}。${ch} ${fresh ? '第一次出現' : '出現過了'}，種類數${fresh ? '變成' : '還是'} ${seen.size}。`;
    if (i === steps.length - 1) note += `走完 ${steps.length} 步，輸出 ${path} 和 ${seen.size}。`;
    frames.push({ g, mark, note });
  });
  const labels = range(-1, m + 2).map(String);
  return grid('範例 2：每一步不管有沒有移動，都記下所在格子的字母', frames, { rowNames: labels, colNames: range(-1, n + 2).map(String) });
})();
