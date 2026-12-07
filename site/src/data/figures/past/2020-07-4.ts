// 圖解 for the editorial of 病毒演化 (2020-07-4).
import type { Mark, TreeFig, TreeNode } from '../../../lib/figures.ts';

// Sample 2 (m = 1, so one position): cost[v][c] for c = A, U, C, G, children
// first; then the letters are read back from the root.
export const cost = (() => {
  const lines: [number, number, string][] = [
    [3, 3, '@'],
    [1, 3, 'A'],
    [2, 3, 'A'],
    [4, 3, 'G'],
    [5, 4, '@'],
  ];
  const letters = ['A', 'U', 'C', 'G'];
  const INF = Infinity;
  const ch: Record<number, string> = {};
  const from: Record<number, number> = {};
  const kids: Record<number, number[]> = {};
  let root = 0;
  for (const [i, j, s] of lines) {
    ch[i] = s;
    kids[i] ??= [];
    if (i === j) root = i;
    else {
      from[i] = j;
      (kids[j] ??= []).push(i);
    }
  }
  const order: number[] = [root];
  for (let p = 0; p < order.length; p++) order.push(...kids[order[p]]);
  const nodes: TreeNode[] = order.map((v) => ({ id: String(v), label: `${v}：${ch[v]}`, ...(v in from ? { parent: String(from[v]) } : {}) }));

  const cost: Record<number, number[]> = {};
  const done: number[] = [];
  let explained = false;
  const show = (x: number) => (x === INF ? '∞' : String(x));
  const sub = () => Object.fromEntries(done.map((v) => [String(v), cost[v].map((x, c) => `${letters[c]} ${show(x)}`).join('・')]));
  const frames: TreeFig['frames'] = [
    { note: `只有一個位置。每個病毒算完後，下面寫著 cost[v][A]、[U]、[C]、[G]。已經確定的字母不能改，其他字母記成 ∞（程式裡是一個很大的數）。` },
  ];

  const go = (v: number) => {
    for (const u of kids[v]) go(u);
    const can = (c: number) => ch[v] === '@' || ch[v] === letters[c];
    // pay[c][k]: what the k-th child adds when v takes letter c.
    const pay = letters.map((_, c) =>
      kids[v].map((u) => {
        const cheapest = Math.min(...cost[u]);
        return Math.min(cost[u][c], cheapest + 1);
      }),
    );
    cost[v] = letters.map((_, c) => (can(c) ? pay[c].reduce((s, x) => s + x, 0) : INF));
    done.push(v);
    const mark: Record<string, Mark> = Object.fromEntries(done.map((u) => [String(u), 'done' as Mark]));
    for (const u of kids[v]) mark[String(u)] = 'sel';
    mark[String(v)] = 'cur';
    const allowed = letters.filter((_, c) => can(c));
    let note: string;
    if (kids[v].length === 0) {
      note = ch[v] === '@' ? `${v} 是 @、沒有孩子：四種字母都能填，代價都是 0。` : `${v} 確定是 ${ch[v]}、沒有孩子：cost[${v}][${ch[v]}] = 0，其他字母是 ∞。`;
    } else {
      const intro = ch[v] === '@' ? `${v} 是 @，${allowed.join('、')} 都能填。` : `${v} 確定是 ${ch[v]}，其他字母是 ∞。`;
      const parts = letters
        .map((l, c) => {
          if (!can(c)) return '';
          const each = kids[v].map((u, k) => (explained ? `${u} 付 ${pay[c][k]}` : `${u} 付 min(${show(cost[u][c])}, ${Math.min(...cost[u])} + 1) = ${pay[c][k]}`));
          return `填 ${l}：${each.join('、')}，合計 ${cost[v][c]}`;
        })
        .filter(Boolean);
      const rule = explained ? '' : '每個孩子填一樣的字母付 cost[孩子][c]，填別的付「孩子最便宜的 cost + 1」，取小的。';
      explained = true;
      note = `${intro}${rule}${parts.join('；')}。`;
    }
    frames.push({ mark, sub: sub(), note });
  };
  go(root);

  // Read the letters back: the root takes its cheapest letter; a child keeps the
  // parent's letter when that is not more expensive, otherwise its own cheapest.
  const pick: Record<number, number> = {};
  const best = Math.min(...cost[root]);
  pick[root] = cost[root].indexOf(best);
  let diff: number[] = [];
  for (const v of order) {
    for (const u of kids[v]) {
      const c = pick[v];
      const cheapest = Math.min(...cost[u]);
      if (cost[u][c] <= cheapest + 1) pick[u] = c;
      else {
        pick[u] = cost[u].indexOf(cheapest);
        diff.push(u);
      }
    }
  }
  diff = diff.sort((x, y) => x - y);
  const mark: Record<string, Mark> = Object.fromEntries(order.map((v) => [String(v), (diff.includes(v) ? 'cur' : 'done') as Mark]));
  const label = Object.fromEntries(order.filter((v) => ch[v] === '@').map((v) => [String(v), `${v}：${letters[pick[v]]}`]));
  const filled = order.filter((v) => ch[v] === '@').map((v) => `${v} 填 ${letters[pick[v]]}`);
  frames.push({
    mark,
    sub: sub(),
    label,
    note: `根 ${root} 沒有來源，答案是 cost[${root}] 裡最小的 ${best}（填 ${letters[pick[root]]}）。照著選回去：${filled.join('、')}，和來源不同的只有 ${diff.join('、')}，距離總和 ${diff.length}。`,
  });

  return { kind: 'tree', caption: '樹上 DP：cost[v][c] 從孩子算到根（範例二）', nodes, frames } as TreeFig;
})();
