// 圖解 for 樹的走訪與樹上 DP (d/06-trees).
import type { GraphFig, Mark, TreeFig, TreeNode } from '../../lib/figures.ts';

// The tree of the lesson rooted at 1: 1-2, 1-3, 2-4, 2-5, 3-6, 6-7.
const parentOf: Record<number, number> = { 2: 1, 3: 1, 4: 2, 5: 2, 6: 3, 7: 6 };
const nodes: TreeNode[] = [1, 2, 3, 4, 5, 6, 7].map((v) => ({ id: String(v), label: String(v), ...(parentOf[v] ? { parent: String(parentOf[v]) } : {}) }));
const kids = (u: number) => [2, 3, 4, 5, 6, 7].filter((v) => parentOf[v] === u);

export const sizes = (() => {
  const depth: Record<number, number> = { 1: 0 };
  const order: number[] = [];
  const size: Record<number, number> = {};
  const go = (u: number) => {
    for (const v of kids(u)) {
      depth[v] = depth[u] + 1;
      go(v);
    }
    size[u] = 1 + kids(u).reduce((s, v) => s + size[v], 0);
    order.push(u);
  };
  go(1);
  const frames: TreeFig['frames'] = [];
  const done = new Set<number>();
  const subs = () => Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map((v) => [String(v), done.has(v) ? `深 ${depth[v]}・大小 ${size[v]}` : `深 ${depth[v]}`]));
  frames.push({ sub: subs(), note: '以 1 為根做 DFS：子節點的深度比自己多 1。子樹大小要等子節點都算完才知道。' });
  for (const u of order) {
    done.add(u);
    const mark: Record<string, Mark> = Object.fromEntries([...done].map((v) => [String(v), 'done' as Mark]));
    mark[String(u)] = 'cur';
    const ks = kids(u);
    frames.push({ mark, sub: subs(), note: ks.length ? `${u} 的子節點 ${ks.join('、')} 都算完了：子樹大小 = 1 + ${ks.map((v) => size[v]).join(' + ')} = ${size[u]}。` : `${u} 沒有子節點，子樹大小是 1。` });
  }
  frames[frames.length - 1].note += '加總寫在遞迴呼叫的後面，子節點才會先算好。';
  return { kind: 'tree', caption: '深度和子樹大小：先算子節點，再算自己', nodes, frames } as TreeFig;
})();

const pos: Record<string, [number, number]> = { '1': [250, 30], '2': [150, 95], '3': [350, 95], '4': [90, 165], '5': [210, 165], '6': [410, 165], '7': [470, 235] };
const treeEdges = Object.entries(parentOf).map(([v, p]) => ({ a: String(p), b: v }));
export const diameter: GraphFig = {
  kind: 'graph',
  caption: '樹的直徑：找兩次最遠的點',
  width: 520,
  height: 265,
  nodes: Object.entries(pos).map(([id, [x, y]]) => ({ id, x, y })),
  edges: treeEdges,
  frames: [
    { mark: { '1': 'sel', '7': 'cur' }, tag: { '1': '0', '2': '1', '3': '1', '4': '2', '5': '2', '6': '2', '7': '3' }, note: '第一次：從 1 出發，算出到每個點的距離（標在點的上面）。最遠的是 7，距離 3。' },
    { mark: { '7': 'sel', '4': 'cur', '5': 'cur' }, tag: { '7': '0', '6': '1', '3': '2', '1': '3', '2': '4', '4': '5', '5': '5' }, note: '第二次：從 7 出發再算一次。最遠的是 4（5 也一樣），距離 5。' },
    {
      mark: { '7': 'done', '6': 'done', '3': 'done', '1': 'done', '2': 'done', '4': 'done' },
      edgeMark: { '6-7': 'done', '3-6': 'done', '1-3': 'done', '1-2': 'done', '2-4': 'done' },
      tag: { '7': '0', '4': '5' },
      note: '7 → 6 → 3 → 1 → 2 → 4 就是樹上最長的路，直徑是 5。兩次搜尋都是 O(n)。',
    },
  ],
};

// Party invitation: dp[u][1] = 1 + sum dp[v][0]; dp[u][0] = sum max(dp[v][0], dp[v][1]).
export const party = (() => {
  const inv: Record<number, number> = {};
  const out: Record<number, number> = {};
  const order: number[] = [];
  const go = (u: number) => {
    kids(u).forEach(go);
    inv[u] = 1 + kids(u).reduce((s, v) => s + out[v], 0);
    out[u] = kids(u).reduce((s, v) => s + Math.max(out[v], inv[v]), 0);
    order.push(u);
  };
  go(1);
  const frames: TreeFig['frames'] = [];
  const done = new Set<number>();
  for (const u of order) {
    done.add(u);
    const mark: Record<string, Mark> = Object.fromEntries([...done].map((v) => [String(v), 'done' as Mark]));
    mark[String(u)] = 'cur';
    const ks = kids(u);
    const sub = Object.fromEntries([...done].map((v) => [String(v), `邀 ${inv[v]}・不邀 ${out[v]}`]));
    const note = ks.length
      ? `${u}：邀請 ${u} 時，子節點 ${ks.join('、')} 都不能邀，1 + ${ks.map((v) => out[v]).join(' + ')} = ${inv[u]}；不邀 ${u} 時，每個子節點取邀或不邀比較大的，${ks.map((v) => Math.max(out[v], inv[v])).join(' + ')} = ${out[u]}。`
      : `${u} 是葉子：邀請它是 1 人，不邀請是 0 人。`;
    frames.push({ mark, sub, note });
  }
  frames[frames.length - 1].note += `答案是根的兩種情況取大的：max(${inv[1]}, ${out[1]}) = ${Math.max(inv[1], out[1])} 人。`;
  return { kind: 'tree', caption: '樹上 DP：宴會最多邀請幾人', nodes, frames } as TreeFig;
})();
