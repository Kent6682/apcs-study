// 圖解 for the editorial of 傳送點 (2019-10-3).
import { grid } from '../../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../../lib/figures.ts';

// Sample 1, BFS as in the editorial: one frame per cell taken from the queue.
// Rows: S, dist, and what is in the queue after the step (front on the left).
export const teleport = (() => {
  const [n, P, L, R] = [8, 7, 1, 3];
  const S = [0, 1, 2, 5, 4, 5, 6, 7];
  const dist = Array(n).fill(-1);
  dist[0] = 0;
  let q = [0];
  const picture = (mark: Record<string, Mark>, note: string): GridFrame => ({ g: [S, [...dist], [...q]] as Cell[][], mark, note });
  const frames: GridFrame[] = [picture({ '1,0': 'cur', '2,0': 'sel' }, 'dist 一開始全部是 −1，代表還沒到過。dist[0] = 0，把 0 放進佇列。')];
  while (q.length) {
    const at = q[0];
    q = q.slice(1);
    const mark: Record<string, Mark> = { [`1,${at}`]: 'cur' };
    const said: string[] = [];
    for (const [side, move] of [
      ['左', -L],
      ['右', R],
    ] as const) {
      const to = at + move;
      const go = `往${side}走 ${Math.abs(move)} 格到 ${to < 0 ? `−${-to}` : to}`;
      if (to < 0 || to >= n) {
        said.push(`${go}，出界，不能走。`);
        continue;
      }
      const land = S[to];
      if (land < 0 || land >= n) {
        mark[`0,${to}`] = 'bad';
        said.push(`${go}，S[${to}] = ${land < 0 ? `−${-land}` : land} 在界外，不能走。`);
        continue;
      }
      mark[`0,${to}`] = 'sel';
      const stop = land === to ? `${to} 是停留點，停在 ${to}` : `被傳送到 ${land}`;
      if (dist[land] === -1) {
        dist[land] = dist[at] + 1;
        q.push(land);
        mark[`1,${land}`] = 'done';
        said.push(`${go}，${stop}。dist[${land}] = ${dist[at]} + 1 = ${dist[land]}，放進佇列。`);
      } else said.push(`${go}，${stop}。${land} 已經到過了，不用再放。`);
    }
    frames.push(picture(mark, `拿出 ${at}（dist[${at}] = ${dist[at]}）。${said.join('')}`));
  }
  const end = frames[frames.length - 1];
  end.note += `佇列空了。dist[${P}] = ${dist[P]}，答案是 ${dist[P]}。`;
  end.mark = { ...end.mark, [`1,${P}`]: 'done' };
  return grid(`BFS：從 0 出發，L = ${L}、R = ${R}（範例 1）`, frames, { rowNames: ['S', 'dist', '佇列'] });
})();
