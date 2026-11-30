// 圖解 for 二元樹 (c/09-binary-tree).
import type { Mark, TreeFig, TreeNode } from '../../lib/figures.ts';

// The tree of the lesson: 1 has 2 and 3; 2 has 4 and 5; 3 has a right child 6; 5 has a left child 7.
const L: Record<number, number> = { 1: 2, 2: 4, 5: 7 };
const R: Record<number, number> = { 1: 3, 2: 5, 3: 6 };
const nodes: TreeNode[] = [1, 2, 3, 4, 5, 6, 7].map((v) => {
  const parent = Object.entries(L).find(([, ch]) => ch === v) ?? Object.entries(R).find(([, ch]) => ch === v);
  return { id: String(v), label: String(v), ...(parent ? { parent: parent[0], side: L[Number(parent[0])] === v ? ('L' as const) : ('R' as const) } : {}) };
});

const pre: number[] = [];
const ino: number[] = [];
const post: number[] = [];
const walk = (v: number | undefined) => {
  if (!v) return;
  pre.push(v);
  walk(L[v]);
  ino.push(v);
  walk(R[v]);
  post.push(v);
};
walk(1);
const level: number[] = [];
{
  const q = [1];
  while (q.length) {
    const v = q.shift()!;
    level.push(v);
    if (L[v]) q.push(L[v]);
    if (R[v]) q.push(R[v]);
  }
}
const numbered = (order: number[]) => Object.fromEntries(order.map((v, i) => [String(v), `第 ${i + 1}`]));

export const walks: TreeFig = {
  kind: 'tree',
  caption: '四種走訪：節點下面是第幾個被拜訪',
  binary: true,
  round: true,
  nodes,
  frames: [
    { sub: numbered(pre), note: `前序（自己 → 左子樹 → 右子樹）：${pre.join(' ')}。一碰到節點就先拜訪它，再往左走。` },
    { sub: numbered(ino), note: `中序（左子樹 → 自己 → 右子樹）：${ino.join(' ')}。左邊全部走完才輪到自己，所以會從最左下的 4 開始。` },
    { sub: numbered(post), note: `後序（左子樹 → 右子樹 → 自己）：${post.join(' ')}。子樹都走完才拜訪自己，根一定是最後一個。` },
    { sub: numbered(level), note: `層序（一層一層，由左到右）：${level.join(' ')}。這就是 BFS：取出一個節點，把它的左、右子節點依序放進 queue。` },
  ],
};

// Heights computed bottom-up on the second tree: 3 has 2 and 5; 2 has a right child 1; 5 has a left child 4.
export const height = (() => {
  const L2: Record<number, number> = { 3: 2, 5: 4 };
  const R2: Record<number, number> = { 3: 5, 2: 1 };
  const ids = [3, 2, 5, 1, 4];
  const ns: TreeNode[] = ids.map((v) => {
    const p = Object.entries(L2).find(([, ch]) => ch === v) ?? Object.entries(R2).find(([, ch]) => ch === v);
    return { id: String(v), label: String(v), ...(p ? { parent: p[0], side: L2[Number(p[0])] === v ? ('L' as const) : ('R' as const) } : {}) };
  });
  const h: Record<string, number> = {};
  const frames: TreeFig['frames'] = [];
  const go = (v: number | undefined): number => {
    if (!v) return 0;
    const a = go(L2[v]);
    const b = go(R2[v]);
    h[v] = 1 + Math.max(a, b);
    const mark: Record<string, Mark> = Object.fromEntries(Object.keys(h).map((id) => [id, 'done' as Mark]));
    mark[String(v)] = 'cur';
    const kids = !L2[v] && !R2[v] ? `${v} 是葉子，左右都是空的（高度 0）` : `左子樹高 ${a}、右子樹高 ${b}`;
    frames.push({ mark, sub: Object.fromEntries(Object.entries(h).map(([id, x]) => [id, `高 ${x}`])), note: `${kids}，所以 ${v} 的高度是 1 + max(${a}, ${b}) = ${h[v]}。` });
    return h[v];
  };
  go(3);
  frames[frames.length - 1].note += '根 3 的高度 3 就是整棵樹的高度。每個節點都要等左右子樹算完才能算，順序正是後序。';
  return { kind: 'tree', caption: '用遞迴由下往上算高度', binary: true, round: true, nodes: ns, frames } as TreeFig;
})();

export const complete: TreeFig = {
  kind: 'tree',
  caption: '完全二元樹的編號：2i、2i + 1、i / 2',
  binary: true,
  round: true,
  nodes: [1, 2, 3, 4, 5, 6, 7].map((v) => ({ id: String(v), label: String(v), ...(v > 1 ? { parent: String(Math.floor(v / 2)), side: v % 2 === 0 ? ('L' as const) : ('R' as const) } : {}) })),
  frames: [
    { mark: { '3': 'cur', '6': 'sel', '7': 'sel', '1': 'done' }, note: '節點 3 的左子節點是 2 × 3 = 6，右子節點是 2 × 3 + 1 = 7，父節點是 3 / 2 = 1。' },
    { mark: { '2': 'cur', '4': 'sel', '5': 'sel', '1': 'done' }, note: '節點 2 的左子節點是 4，右子節點是 5，父節點是 2 / 2 = 1。不用 L、R 陣列，用編號就能算出上下關係。' },
  ],
};
