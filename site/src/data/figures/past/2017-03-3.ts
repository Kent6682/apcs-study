// 圖解 for the editorial of 數字龍捲風 (2017-03-3).
import { grid, marks, range } from '../../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../../lib/figures.ts';

// A 5 × 5 table, first step to the left: every step count is used for two
// directions, then grows by one. One frame per straight run.
export const tornado = (() => {
  const N = 5;
  const g: Cell[][] = range(0, N).map((r) => range(0, N).map((c) => (r * N + c + 1) % 10));
  const dr = [0, -1, 0, 1];
  const dc = [-1, 0, 1, 0];
  const name = ['左', '上', '右', '下'];
  const order: Cell[][] = g.map((line) => line.map(() => null));
  let r = Math.floor(N / 2);
  let c = Math.floor(N / 2);
  let dir = 0;
  let printed = 1;
  order[r][c] = 1;
  // The table itself is drawn; the cells already printed are marked.
  const view = (cur: [number, number][]) => {
    const mark: Record<string, Mark> = marks(order, (v) => (v !== null ? 'done' : undefined));
    for (const [rr, cc] of cur) mark[`${rr},${cc}`] = 'cur';
    return mark;
  };
  const frames: GridFrame[] = [{ g, mark: view([[r, c]]), note: `從正中間 (${r}, ${c}) 出發，先印出 ${g[r][c]}。` }];
  let steps = 1;
  while (printed < N * N) {
    for (let turn = 0; turn < 2 && printed < N * N; turn++) {
      const run: [number, number][] = [];
      const digits: Cell[] = [];
      for (let k = 0; k < steps && printed < N * N; k++) {
        r += dr[dir];
        c += dc[dir];
        printed++;
        order[r][c] = printed;
        run.push([r, c]);
        digits.push(g[r][c]);
      }
      const short = run.length < steps;
      frames.push({
        g,
        mark: view(run),
        note: `往${name[dir]}走 ${run.length} 步，印出 ${digits.join('、')}。${short ? `規律上這段要走 ${steps} 步，但 ${N * N} 格已經全部印完，就停在這裡。` : turn === 0 ? `同樣的 ${steps} 步還要再用一次。` : `${steps} 步用了兩次，下一段起改走 ${steps + 1} 步。`}`,
      });
      dir = (dir + 1) % 4;
    }
    steps++;
  }
  return grid('第一步往左：左 1、上 1、右 2、下 2、左 3、上 3、右 4、下 4、左 4', frames);
})();
