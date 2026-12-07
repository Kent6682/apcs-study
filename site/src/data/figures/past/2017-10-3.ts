// 圖解 for the editorial of 樹狀圖分析 (2017-10-3).
import type { Mark, TreeFig, TreeFrame, TreeNode } from '../../../lib/figures.ts';

// Sample 1: find the root, then height(root) as in the editorial, adding each
// height to total when it is known.
export const heights = (() => {
  const input = '5\n2 2 3\n0\n1 4\n1 5\n0';
  const nums = input.split(/\s+/).map(Number);
  const n = nums[0];
  const children: number[][] = [[]];
  const hasParent = Array(n + 1).fill(false);
  let at = 1;
  for (let i = 1; i <= n; i++) {
    const k = nums[at++];
    children.push(nums.slice(at, at + k));
    for (const c of nums.slice(at, at + k)) hasParent[c] = true;
    at += k;
  }
  const root = [...Array(n).keys()].map((i) => i + 1).find((v) => !hasParent[v])!;
  const withParent = [...Array(n).keys()].map((i) => i + 1).filter((v) => hasParent[v]);

  // Nodes in preorder, so children keep the order of the input.
  const nodes: TreeNode[] = [];
  const add = (v: number, p?: number) => {
    nodes.push({ id: String(v), label: String(v), ...(p ? { parent: String(p) } : {}) });
    for (const c of children[v]) add(c, v);
  };
  add(root);

  const h: Record<number, number> = {};
  const open = new Set<number>();
  const frames: TreeFrame[] = [];
  const snap = (now: number, note: string) => {
    const mark: Record<string, Mark> = {};
    const sub: Record<string, string> = {};
    for (const v of open) {
      mark[v] = 'cur';
      sub[v] = '計算中…';
    }
    for (const [v, x] of Object.entries(h)) {
      mark[v] = 'done';
      sub[v] = `高 ${x}`;
    }
    mark[now] = 'sel';
    frames.push({ mark, sub, note });
  };
  frames.push({ mark: { [root]: 'sel' }, note: `讀輸入時，${withParent.join('、')} 都被當成子節點讀到過，只有 ${root} 沒有：根是 ${root}。從 height(${root}) 開始。` });

  let total = 0;
  const height = (v: number): number => {
    const kids = children[v];
    if (kids.length) {
      open.add(v);
      snap(v, `呼叫 height(${v})：子節點是 ${kids.join('、')}，要先算出${kids.length > 1 ? '它們' : '它'}的高度。`);
    }
    const got = kids.map((c) => height(c));
    const hv = got.reduce((m, x) => Math.max(m, x + 1), 0);
    total += hv;
    open.delete(v);
    h[v] = hv;
    if (kids.length) {
      const how = got.length === 1 ? `${got[0]} + 1 = ${hv}` : `max(${got.map((x) => `${x} + 1`).join(', ')}) = ${hv}`;
      snap(v, `${kids.join('、')} 的高度${kids.length > 1 ? '都' : ''}算好了，height(${v}) 的 h = ${how}。total += ${hv}，total = ${total}。`);
    } else snap(v, `height(${v})：${v} 沒有子節點，迴圈不會執行，h = 0。total += 0，total = ${total}。`);
    return hv;
  };
  height(root);
  frames[frames.length - 1].note += `回到主程式，印出根 ${root} 和總和 ${total}。`;
  return { kind: 'tree', caption: '找根，再從根往下遞迴算高度（範例 1）', round: true, nodes, frames } as TreeFig;
})();
