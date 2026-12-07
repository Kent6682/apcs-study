// 圖解 for the editorial of 線段覆蓋長度 (2016-03-3).
import { GAP, grid, range } from '../../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../../lib/figures.ts';

// Sample 1. Column i is the piece of the line from i to i + 1, as in the
// editorial's first idea. A segment row only draws the pieces it covers; the
// last row is the merged result: closed pieces green, the open one highlighted.
export const merge = (() => {
  const input: [number, number][] = [
    [1, 4],
    [6, 9],
    [3, 7],
    [12, 15],
  ];
  const seg = [...input].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const W = Math.max(...seg.map((s) => s[1]));
  const name = (s: [number, number]) => `(${s[0]}, ${s[1]})`;
  const bar = (s: [number, number]): Cell[] => range(0, W).map((i) => (i >= s[0] && i < s[1] ? null : GAP));
  const line: Cell[] = range(0, W).map(() => null);
  const rows = seg.length;
  const g: Cell[][] = [...seg.map(bar), line];

  // Pieces of the merged row: closed ones and the one still open.
  const closed: [number, number][] = [];
  const view = (reading: number, open: [number, number] | null): Record<string, Mark> => {
    const mark: Record<string, Mark> = {};
    seg.forEach((s, k) => {
      if (k > reading) return;
      for (let i = s[0]; i < s[1]; i++) mark[`${k},${i}`] = k === reading ? 'sel' : 'dim';
    });
    for (const [l, r] of closed) for (let i = l; i < r; i++) mark[`${rows},${i}`] = 'done';
    if (open) for (let i = open[0]; i < open[1]; i++) mark[`${rows},${i}`] = 'cur';
    return mark;
  };

  const frames: GridFrame[] = [
    {
      g: [...input.map(bar), line],
      rowNames: [...input.map(name), '合併'],
      note: `輸入的順序是 ${input.map(name).join('、')}。第 i 格代表數線上 i 到 i + 1 這一小段。`,
    },
  ];
  const rowNames = [...seg.map(name), '合併'];
  let curL = seg[0][0];
  let curR = seg[0][1];
  let total = 0;
  frames.push({
    g,
    rowNames,
    mark: view(0, [curL, curR]),
    note: `照開始座標排序後是 ${seg.map(name).join('、')}。目前這一段從第一條開始：[${curL}, ${curR}]。`,
  });
  for (let i = 1; i < seg.length; i++) {
    const [L, R] = seg[i];
    let note: string;
    if (L <= curR) {
      const was = curR;
      curR = Math.max(curR, R);
      note = `${name(seg[i])}：${L} ≤ curR = ${was}，接得上。curR = max(${was}, ${R}) = ${curR}，目前這一段變成 [${curL}, ${curR}]。`;
    } else {
      total += curR - curL;
      note = `${name(seg[i])}：${L} > curR = ${curR}，中間有空隙，接不上。[${curL}, ${curR}] 不會再變長，total += ${curR} − ${curL}，total = ${total}。目前這一段換成 [${L}, ${R}]。`;
      closed.push([curL, curR]);
      curL = L;
      curR = R;
    }
    frames.push({ g, rowNames, mark: view(i, [curL, curR]), note });
  }
  const last = curR - curL;
  total += last;
  closed.push([curL, curR]);
  frames.push({
    g,
    rowNames,
    mark: view(seg.length, null),
    note: `迴圈結束，最後一段 [${curL}, ${curR}] 還沒加進去：total += ${curR} − ${curL}，total = ${total}。`,
  });
  return grid('排序後由左到右合併線段（範例 1）', frames, { width: 1.7 });
})();
