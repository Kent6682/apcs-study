// 圖解 for 並查集與優先佇列 (d/09-dsu-heap).
import { row } from '../../lib/figures.ts';
import type { GraphFig, GraphFrame, Mark, TreeFig } from '../../lib/figures.ts';

// Merging piles 4 3 2 6, always the two lightest; drawn in order, smallest first.
export const piles = row('合併費用最少：每次合併最輕的兩堆', [
  { a: [2, 3, 4, 6], mark: { 0: 'sel', 1: 'sel' }, note: '四堆沙放進優先佇列，最輕的先出來。取出最輕的兩堆：2 和 3。' },
  { a: [4, 5, 6], mark: { 1: 'done' }, note: '2 + 3 = 5，費用 5。新的一堆 5 放回去，和剩下的一起比。接著最輕的兩堆是 4 和 5。' },
  { a: [6, 9], mark: { 1: 'done' }, note: '4 + 5 = 9，費用累計 5 + 9 = 14。接著是 6 和 9。' },
  { a: [15], mark: { 0: 'done' }, note: '6 + 9 = 15，費用累計 14 + 15 = 29。只剩一堆了，最少的總費用是 29。' },
]);

// Union-find on 6 people: unite(1, 2), unite(3, 4), query(1, 4), unite(2, 3), query(1, 4).
export const dsu: TreeFig = {
  kind: 'tree',
  caption: '並查集：每一組是一棵樹，根就是代表',
  round: true,
  nodes: [1, 2, 3, 4, 5, 6].map((v) => ({ id: String(v), label: String(v) })),
  frames: [
    { note: '一開始每個人自己一組，parent 都指向自己，每個人都是自己那一組的代表。' },
    { parent: { '2': '1' }, mark: { '1': 'cur', '2': 'sel' }, note: 'unite(1, 2)：代表是 1 和 2，兩組一樣大，把 2 接到 1 下面。' },
    { parent: { '2': '1', '4': '3' }, mark: { '3': 'cur', '4': 'sel' }, note: 'unite(3, 4)：把 4 接到 3 下面。' },
    { parent: { '2': '1', '4': '3' }, mark: { '1': 'sel', '3': 'sel', '4': 'cur' }, note: '1 和 4 同組嗎？find(1) = 1；find(4) 往上找到 3。代表不一樣，不同組。' },
    { parent: { '2': '1', '4': '3', '3': '1' }, mark: { '1': 'cur', '3': 'sel' }, note: 'unite(2, 3)：先找代表，2 的是 1，3 的是 3。兩組都是 2 人，把 3 那一組整個接到 1 下面。' },
    { parent: { '2': '1', '4': '1', '3': '1' }, mark: { '1': 'done', '4': 'cur' }, note: '再問 1 和 4：find(4) 走 4 → 3 → 1，代表都是 1，同一組。路徑壓縮順便讓 4 直接指向 1，下次一步就找到。' },
  ],
};

// Kruskal on the graph of the shortest-path lesson.
export const kruskal = (() => {
  const nodes = [
    { id: '1', x: 40, y: 120 },
    { id: '2', x: 190, y: 40 },
    { id: '3', x: 190, y: 200 },
    { id: '4', x: 340, y: 120 },
    { id: '5', x: 480, y: 120 },
  ];
  const edges: [number, number, number][] = [
    [1, 2, 4],
    [1, 3, 1],
    [3, 2, 2],
    [2, 4, 5],
    [3, 4, 8],
    [4, 5, 3],
  ];
  const group: Record<number, number> = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 };
  const find = (x: number): number => (group[x] === x ? x : (group[x] = find(group[x])));
  const sorted = [...edges].sort((x, y) => x[2] - y[2]);
  const edgeMark: Record<string, Mark> = {};
  const frames: GraphFrame[] = [{ note: `道路照造價由小到大排好：${sorted.map((e) => e[2]).join('、')}。一開始每個城市自己一組。` }];
  let used = 0;
  let total = 0;
  for (const [a, b, w] of sorted) {
    if (used === 4) break;
    const k = `${a}-${b}`;
    const ra = find(a);
    const rb = find(b);
    let note: string;
    if (ra !== rb) {
      group[rb] = ra;
      used++;
      total += w;
      edgeMark[k] = 'done';
      note = `造價 ${w}：${a} 和 ${b} 不同組，修這條路，兩組合併。已經修了 ${used} 條。`;
    } else {
      edgeMark[k] = 'bad';
      note = `造價 ${w}：${a} 和 ${b} 已經在同一組（經過別的路連起來了），修了只會多花錢，跳過。`;
    }
    frames.push({ edgeMark: { ...edgeMark, [k]: edgeMark[k] === 'done' ? 'cur' : 'bad' }, note });
  }
  frames[frames.length - 1].note += `修了 n − 1 = 4 條路，5 個城市全部連通，總造價 ${total}。造價 8 的路不用看了。`;
  return {
    kind: 'graph',
    caption: '最小生成樹（Kruskal）：便宜的路先修',
    width: 520,
    height: 240,
    nodes,
    edges: edges.map(([a, b, w]) => ({ a: String(a), b: String(b), w })),
    frames,
  } as GraphFig;
})();
