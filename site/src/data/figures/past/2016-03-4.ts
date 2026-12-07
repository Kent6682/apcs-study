// 圖解 for the editorial of 血緣關係 (2016-03-4).
import type { Mark, TreeFig, TreeNode } from '../../../lib/figures.ts';

// Sample 1: the recursion depth(v) returns the longest way down and keeps the
// two largest depth(c) + 1 of the children; one frame per person, children first.
export const longest = (() => {
  const n = 6;
  const pairs: [number, number][] = [
    [3, 0],
    [3, 5],
    [0, 1],
    [0, 2],
    [5, 4],
  ];
  const children: number[][] = Array.from({ length: n }, () => []);
  const parent: number[] = Array(n).fill(-1);
  for (const [a, b] of pairs) {
    children[a].push(b);
    parent[b] = a;
  }
  const root = parent.indexOf(-1);

  // Nodes listed root first, then level by level, so children keep the input order.
  const order: number[] = [root];
  for (let i = 0; i < order.length; i++) order.push(...children[order[i]]);
  const nodes: TreeNode[] = order.map((v) => ({ id: String(v), label: String(v), ...(parent[v] >= 0 ? { parent: String(parent[v]) } : {}) }));

  const depth: number[] = Array(n).fill(0);
  const path: number[] = Array(n).fill(0);
  const done: number[] = [];
  let best = 0;
  let top = root;
  const frames: TreeFig['frames'] = [];
  const sub = () => Object.fromEntries(done.map((v) => [String(v), `depth ${depth[v]}・路長 ${path[v]}`]));
  const picture = (v: number) => {
    const mark: Record<string, Mark> = Object.fromEntries(done.map((u) => [String(u), 'done' as Mark]));
    for (const c of children[v]) mark[String(c)] = 'sel';
    mark[String(v)] = 'cur';
    return mark;
  };
  frames.push({ note: `以祖先 ${root} 為根。算完的人下面寫著 depth 和「以他為最高點的最長路」。depth(v) 要等小孩都算完才知道，所以在遞迴回來的時候才算。` });

  const go = (v: number): number => {
    let first = 0;
    let second = 0;
    const ds: number[] = [];
    for (const c of children[v]) {
      const d = go(c) + 1;
      ds.push(d);
      if (d > first) {
        second = first;
        first = d;
      } else if (d > second) second = d;
    }
    if (first + second > best) {
      best = first + second;
      top = v;
    }
    depth[v] = first;
    path[v] = first + second;
    done.push(v);
    const note = ds.length
      ? `${v} 的小孩 ${children[v].join('、')}：depth + 1 是 ${ds.join('、')}，first = ${first}、second = ${second}。以 ${v} 為最高點的路長 ${first} + ${second} = ${first + second}，best = ${best}；回傳 ${first}。`
      : `${v} 沒有小孩：first、second 都是 0，回傳 depth(${v}) = 0。`;
    frames.push({ mark: picture(v), sub: sub(), note });
    return first;
  };
  go(root);

  // The longest path: from its highest person, down the two deepest children.
  const down = (v: number): number[] => {
    const next = children[v].find((c) => depth[c] + 1 === depth[v]);
    return next === undefined || depth[v] === 0 ? [v] : [v, ...down(next)];
  };
  const deepest = [...children[top]].sort((a, b) => depth[b] - depth[a]).slice(0, 2);
  const two = children[top].filter((c) => deepest.includes(c));
  const line = two.length === 2 ? [...down(two[0]).reverse(), top, ...down(two[1])] : [top, ...two.flatMap(down)];
  const mark: Record<string, Mark> = Object.fromEntries(order.map((v) => [String(v), (line.includes(v) ? 'done' : 'dim') as Mark]));
  frames.push({ mark, sub: sub(), note: `best 最後是 ${best}，來自最高點 ${top}：${line.join(' → ')} 這條路經過 ${line.length - 1} 段親子關係。答案是 ${best}。` });

  return { kind: 'tree', caption: '每個人算 depth，順便用最大的兩個小孩更新答案', nodes, frames } as TreeFig;
})();
