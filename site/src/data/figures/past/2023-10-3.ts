// 圖解 for the editorial of 搬家 (2023-10-3).
import { grid } from '../../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../../lib/figures.ts';

// Sample 2, BFS as in the editorial (directions 0 up, 1 right, 2 down, 3 left),
// one frame per pipe taken from the queue. Green: counted in this piece,
// blue: waiting in the queue, faded: an earlier piece.
export const pipes = (() => {
  const map = ['F70I0', 'LXHJ0', '0I0HH'];
  const n = map.length;
  const m = map[0].length;
  const g: Cell[][] = map.map((line) => [...line]);
  const dr = [-1, 0, 1, 0];
  const dc = [0, 1, 0, -1];
  const dirName = ['上', '右', '下', '左'];
  const where = ['上面', '右邊', '下面', '左邊'];
  const openings: Record<string, number[]> = { F: [1, 2], H: [1, 3], '7': [3, 2], I: [0, 2], X: [0, 1, 2, 3], L: [1, 0], J: [3, 0] };
  const opens = (p: string, d: number) => (openings[p] ?? []).includes(d);
  const pos = (r: number, c: number) => `(${r}, ${c})`;

  const piece: number[][] = map.map((line) => [...line].map(() => 0));
  const frames: GridFrame[] = [];
  const sizes: number[] = [];
  let id = 0;
  for (let r0 = 0; r0 < n; r0++)
    for (let c0 = 0; c0 < m; c0++) {
      if (map[r0][c0] === '0' || piece[r0][c0]) continue;
      id++;
      const counted = new Set<string>();
      let q: [number, number][] = [[r0, c0]];
      piece[r0][c0] = id;
      let count = 0;
      while (q.length) {
        const [r, c] = q[0];
        q = q.slice(1);
        count++;
        counted.add(`${r},${c}`);
        const p = map[r][c];
        const said: string[] = [];
        const bad: string[] = [];
        for (let d = 0; d < 4; d++) {
          const nr = r + dr[d];
          const nc = c + dc[d];
          if (nr < 0 || nr >= n || nc < 0 || nc >= m || piece[nr][nc]) continue;
          const o = map[nr][nc];
          if (o === '0') continue;
          const back = (d + 2) % 4;
          if (opens(p, d) && opens(o, back)) {
            piece[nr][nc] = id;
            q.push([nr, nc]);
            said.push(`${where[d]} ${pos(nr, nc)} 是 ${o}：${p} 朝${dirName[d]}、${o} 朝${dirName[back]}都有開口，接上，放進佇列。`);
          } else {
            bad.push(`${nr},${nc}`);
            said.push(`${where[d]} ${pos(nr, nc)} 是 ${o}，接不上：${opens(p, d) ? `${o} 沒有朝${dirName[back]}的開口` : `${p} 沒有朝${dirName[d]}的開口`}${opens(o, back) || opens(p, d) ? '' : `，${o} 也沒有朝${dirName[back]}的開口`}。`);
          }
        }
        const mark: Record<string, Mark> = {};
        piece.forEach((line, rr) =>
          line.forEach((v, cc) => {
            if (!v) return;
            if (v < id) mark[`${rr},${cc}`] = 'dim';
            else mark[`${rr},${cc}`] = counted.has(`${rr},${cc}`) ? 'done' : 'sel';
          }),
        );
        mark[`${r},${c}`] = 'cur';
        for (const k of bad) mark[k] = 'bad';
        const start = count === 1 ? `${pos(r, c)} 的 ${p} 還沒走過，從這裡開始第 ${id} 塊的 BFS。` : '';
        let note = `${start}拿出 ${pos(r, c)} 的 ${p}，數量 ${count}。${said.length ? said.join('') : '沒有新的水管接得上。'}`;
        if (!q.length) note += `佇列空了，這一塊大小 ${count}。`;
        frames.push({ g, mark, note });
      }
      sizes.push(count);
    }
  const best = Math.max(...sizes);
  const bestId = sizes.indexOf(best) + 1;
  frames.push({
    g,
    mark: Object.fromEntries(piece.flatMap((line, r) => line.flatMap((v, c) => (v ? [[`${r},${c}`, (v === bestId ? 'done' : 'dim') as Mark]] : [])))),
    note: `每個水管都走過了。各塊的大小是 ${sizes.join('、')}，最大的是 ${best}。`,
  });
  return grid('用 BFS 數每一塊接在一起的水管（範例 2）', frames);
})();
