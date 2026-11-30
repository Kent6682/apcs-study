// 圖解 for 圖與最短路 (d/07-graphs).
import type { GraphFig, GraphFrame, Mark } from '../../lib/figures.ts';

// BFS on 1-2, 1-3, 2-4, 3-4, 4-5; 6 has no edges.
export const bfs: GraphFig = {
  kind: 'graph',
  caption: '沒有長度的圖：BFS 一層一層算距離',
  width: 520,
  height: 200,
  nodes: [
    { id: '1', x: 40, y: 100 },
    { id: '2', x: 150, y: 40 },
    { id: '3', x: 150, y: 160 },
    { id: '4', x: 260, y: 100 },
    { id: '5', x: 370, y: 100 },
    { id: '6', x: 480, y: 100 },
  ],
  edges: [
    { a: '1', b: '2' },
    { a: '1', b: '3' },
    { a: '2', b: '4' },
    { a: '3', b: '4' },
    { a: '4', b: '5' },
  ],
  frames: [
    { mark: { '1': 'cur' }, tag: { '1': '0' }, note: '起點 1 的距離是 0，放進 queue。' },
    { mark: { '1': 'done', '2': 'cur', '3': 'cur' }, edgeMark: { '1-2': 'cur', '1-3': 'cur' }, tag: { '1': '0', '2': '1', '3': '1' }, note: '取出 1，還沒走過的鄰居 2、3 距離是 1。' },
    { mark: { '1': 'done', '2': 'done', '3': 'done', '4': 'cur' }, edgeMark: { '1-2': 'done', '1-3': 'done', '2-4': 'cur' }, tag: { '1': '0', '2': '1', '3': '1', '4': '2' }, note: '取出 2，4 第一次被走到，距離 2。再取出 3 時，4 已經有距離了，不再更新。' },
    { mark: { '1': 'done', '2': 'done', '3': 'done', '4': 'done', '5': 'cur' }, edgeMark: { '1-2': 'done', '1-3': 'done', '2-4': 'done', '4-5': 'cur' }, tag: { '1': '0', '2': '1', '3': '1', '4': '2', '5': '3' }, note: '取出 4，5 的距離是 3。' },
    { mark: { '1': 'done', '2': 'done', '3': 'done', '4': 'done', '5': 'done', '6': 'bad' }, edgeMark: { '1-2': 'done', '1-3': 'done', '2-4': 'done', '4-5': 'done' }, tag: { '1': '0', '2': '1', '3': '1', '4': '2', '5': '3', '6': '−1' }, note: 'queue 空了。6 沒有連到任何點，距離維持 −1。每個點、每條邊只處理一次，O(n + m)。' },
  ],
};

// Dijkstra on 1-2 (4), 1-3 (1), 3-2 (2), 2-4 (5), 3-4 (8), 4-5 (3).
export const dijkstra = (() => {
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
  const INF = Infinity;
  const dist: Record<number, number> = { 1: 0, 2: INF, 3: INF, 4: INF, 5: INF };
  const from: Record<number, number> = {};
  const done = new Set<number>();
  const tag = () => Object.fromEntries(Object.entries(dist).map(([k, v]) => [k, v === INF ? '∞' : String(v)]));
  const frames: GraphFrame[] = [{ mark: { '1': 'sel' }, tag: tag(), note: '起點 1 的距離是 0，其他點還不知道，先當成 ∞。' }];
  const key =(a: number, b: number) => (edges.some(([x, y]) => x === a && y === b) ? `${a}-${b}` : `${b}-${a}`);
  while (done.size < 5) {
    const u = [1, 2, 3, 4, 5].filter((v) => !done.has(v)).sort((a, b) => dist[a] - dist[b])[0];
    done.add(u);
    const mark: Record<string, Mark> = Object.fromEntries([...done].map((v) => [String(v), 'done' as Mark]));
    mark[String(u)] = 'cur';
    const edgeMark: Record<string, Mark> = Object.fromEntries(Object.entries(from).map(([v, p]) => [key(p, Number(v)), 'done' as Mark]));
    const changed: string[] = [];
    for (const [a, b, w] of edges) {
      const v = a === u ? b : b === u ? a : 0;
      if (!v || done.has(v)) continue;
      if (dist[u] + w < dist[v]) {
        changed.push(`${v} 變成 ${dist[u]} + ${w} = ${dist[u] + w}${dist[v] === INF ? '' : `（原本 ${dist[v]}）`}`);
        dist[v] = dist[u] + w;
        from[v] = u;
        mark[String(v)] = 'sel';
        edgeMark[key(a, b)] = 'cur';
      }
    }
    const note =`還沒確定的點裡，${u} 的距離 ${dist[u]} 最小，取出來確定它。${changed.length ? `用它更新鄰居：${changed.join('，')}。` : '它沒有可以更新的鄰居了。'}`;
    frames.push({ mark, edgeMark, tag: tag(), note });
  }
  frames[frames.length - 1].note += '全部確定了：1 到 5 最短是 11，走 1 → 3 → 2 → 4 → 5。';
  return {
    kind: 'graph',
    caption: '有長度的圖：Dijkstra 每次確定距離最小的點',
    width: 520,
    height: 240,
    nodes,
    edges: edges.map(([a, b, w]) => ({ a: String(a), b: String(b), w })),
    frames,
  } as GraphFig;
})();

// Topological sort: 1→3, 2→3, 3→4, 2→5, 4→6, 5→6.
export const topo = (() => {
  const nodes = [
    { id: '1', x: 50, y: 50 },
    { id: '2', x: 50, y: 170 },
    { id: '3', x: 200, y: 50 },
    { id: '5', x: 200, y: 170 },
    { id: '4', x: 340, y: 50 },
    { id: '6', x: 470, y: 110 },
  ];
  const edges: [number, number][] = [
    [1, 3],
    [2, 3],
    [3, 4],
    [2, 5],
    [4, 6],
    [5, 6],
  ];
  const indeg: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  edges.forEach(([, b]) => indeg[b]++);
  const order: number[] = [];
  const q: number[] = [1, 2, 3, 4, 5, 6].filter((u) => indeg[u] === 0);
  const tag = () => Object.fromEntries([1, 2, 3, 4, 5, 6].map((u) => [String(u), order.includes(u) ? `第 ${order.indexOf(u) + 1}` : `入 ${indeg[u]}`]));
  const picture = (cur?: number): Pick<GraphFrame, 'mark' | 'edgeMark'> => {
    const mark: Record<string, Mark> = {};
    order.forEach((u) => (mark[String(u)] = 'done'));
    q.forEach((u) => (mark[String(u)] = 'sel'));
    if (cur) mark[String(cur)] = 'cur';
    const edgeMark: Record<string, Mark> = Object.fromEntries(edges.filter(([a]) => order.includes(a)).map(([a, b]) => [`${a}-${b}`, 'dim' as Mark]));
    return { mark, edgeMark };
  };
  const frames: GraphFrame[] = [{ ...picture(), tag: tag(), note: '點上面寫的是入度：還有幾門先修課沒修。1 和 2 是 0，現在就能修，放進 queue。' }];
  while (q.length) {
    const u = q.shift()!;
    order.push(u);
    const freed: number[] = [];
    edges.filter(([a]) => a === u).forEach(([, b]) => {
      indeg[b]--;
      if (indeg[b] === 0) {
        q.push(b);
        freed.push(b);
      }
    });
    const next = edges.filter(([a]) => a === u).map(([, b]) => b);
    const note = `修 ${u}。${next.length ? `後面的 ${next.join('、')} 入度減 1${freed.length ? `，${freed.join('、')} 減到 0，放進 queue` : ''}。` : '它後面沒有課。'}`;
    frames.push({ ...picture(u), tag: tag(), note });
  }
  frames[frames.length - 1].note += `排出的順序是 ${order.join(' ')}，6 門都排到了。如果少於 n 門，代表有一圈課互相是先修課。`;
  return {
    kind: 'graph',
    caption: '拓撲排序：先修課修完才能修',
    width: 520,
    height: 220,
    nodes,
    edges: edges.map(([a, b]) => ({ a: String(a), b: String(b), dir: true })),
    frames,
  } as GraphFig;
})();
