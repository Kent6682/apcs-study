// 圖解 for 分治 (d/08-divide-conquer).
import { callTree, grid } from '../../lib/figures.ts';
import type { Cell, GridFrame, Mark, TreeFig, TreeNode } from '../../lib/figures.ts';

// Merge sort of 5 2 8 1 9 3 7 4, one level per step: split down, then merge up.
export const mergeSort = (() => {
  const a = [5, 2, 8, 1, 9, 3, 7, 4];
  const nodes: TreeNode[] = [];
  const depthOf: Record<string, number> = {};
  const seg: Record<string, number[]> = {};
  const build = (l: number, r: number, d: number, parent?: string) => {
    const id = `${l}-${r}`;
    seg[id] = a.slice(l, r);
    depthOf[id] = d;
    nodes.push({ id, label: seg[id].join(' '), ...(parent ? { parent } : {}) });
    if (r - l > 1) {
      const mid = Math.floor((l + r) / 2);
      build(l, mid, d + 1, id);
      build(mid, r, d + 1, id);
    }
  };
  build(0, a.length, 0);
  const ids = nodes.map((x) => x.id);
  const upTo = (d: number) => ids.filter((id) => depthOf[id] <= d);
  const sorted = (d: number) => Object.fromEntries(ids.filter((id) => depthOf[id] >= d).map((id) => [id, [...seg[id]].sort((x, y) => x - y).join(' ')]));
  const markDepth = (d: number, m: Mark, below?: Mark) => Object.fromEntries(ids.filter((id) => depthOf[id] >= d).map((id) => [id, depthOf[id] === d ? m : below ?? 'done']));
  const frames: TreeFig['frames'] = [
    { show: upTo(0), note: '分：先把整個陣列切成左右兩半。' },
    { show: upTo(1), note: '兩半再各自切成兩半……' },
    { show: upTo(2), note: '……一直切到每一段只剩一個數。' },
    { show: upTo(3), mark: markDepth(3, 'done'), note: '只有一個數的段落本來就排好了。這時開始往回合併。' },
    { label: sorted(2), mark: markDepth(2, 'cur'), note: '合：兩個排好的小段合併成一段，例如 5 和 2 合成 2 5。' },
    { label: sorted(1), mark: markDepth(1, 'cur'), note: '再往上一層：2 5 和 1 8 合成 1 2 5 8。' },
    { label: sorted(0), mark: markDepth(0, 'cur'), note: '最上面一層合併完，整個陣列排好了。每一層的合併加起來都是 8 個數（O(n)），一共切了 3 層（log₂8），所以是 O(n log n)。' },
  ];
  return { kind: 'tree', caption: '合併排序：切成兩半，排好再合併', nodes, frames } as TreeFig;
})();

// Merging 1 2 5 8 with 3 4 7 9: take the smaller of the two front numbers.
export const merge = (() => {
  const L = [1, 2, 5, 8];
  const R = [3, 4, 7, 9];
  const tmp: Cell[] = [];
  let i = 0;
  let j = 0;
  const picture = (extra: Record<string, Mark>, note: string): GridFrame => {
    const mark: Record<string, Mark> = { ...extra };
    for (let k = 0; k < i; k++) mark[`0,${k}`] ??= 'dim';
    for (let k = 0; k < j; k++) mark[`1,${k}`] ??= 'dim';
    if (tmp.length) mark[`2,${tmp.length - 1}`] = 'done';
    return { g: [L, R, [...tmp]], mark, note };
  };
  const frames: GridFrame[] = [picture({ '0,0': 'sel', '1,0': 'sel' }, '左右兩邊都已經排好。最小的數一定在某一邊的最前面，所以每次只要比較兩邊最前面的數。')];
  while (i < L.length && j < R.length) {
    const takeLeft = L[i] <= R[j];
    const [x, y] = [L[i], R[j]];
    const pick = takeLeft ? `0,${i}` : `1,${j}`;
    const other = takeLeft ? `1,${j}` : `0,${i}`;
    tmp.push(takeLeft ? L[i] : R[j]);
    if (takeLeft) i++;
    else j++;
    frames.push(picture({ [pick]: 'cur', [other]: 'sel' }, `比較 ${x} 和 ${y}，${takeLeft ? x : y} 比較小，拿它放進 tmp。`));
  }
  while (j < R.length) {
    tmp.push(R[j++]);
  }
  while (i < L.length) {
    tmp.push(L[i++]);
  }
  frames.push(picture({}, '左邊拿完了，右邊剩下的 9 直接接在後面。合併 8 個數只比較了 7 次，O(n)。'));
  return grid('合併兩個排好的序列', frames, { rowNames: ['左', '右', 'tmp'] });
})();

export const power = callTree('快速冪：pow(2, 10)', {
  root: 10,
  label: (b) => `pow(2, ${b})`,
  calls: (b) => (b === 0 ? [] : [Math.floor(b / 2)]),
  result: (b, got) => (b === 0 ? 1 : got[0] * got[0] * (b % 2 === 1 ? 2 : 1)),
  callNote: (b) => (b === 0 ? '呼叫 pow(2, 0)。' : `pow(2, ${b})：先算 pow(2, ${Math.floor(b / 2)})，也就是 b / 2 次方。`),
  returnNote: (b, v, got) => (b === 0 ? 'b = 0，回傳 1。' : `half = ${got[0]}，${got[0]} × ${got[0]} = ${got[0] * got[0]}${b % 2 === 1 ? `；b 是奇數，再多乘一個 2，得到 ${v}` : ''}。回傳 ${v}。`),
  end: 'b 每次減半：10 → 5 → 2 → 1 → 0，只呼叫了 5 次。b 是 10¹⁸ 也只要大約 60 層。',
});
