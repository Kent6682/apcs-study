// 圖解 for DFS 深度優先搜尋 (c/06-dfs).
import { grid } from '../../lib/figures.ts';
import type { Cell, GraphFig, GridFrame, Mark } from '../../lib/figures.ts';

const dr = [-1, 1, 0, 0];
const dc = [0, 0, -1, 1];

// Islands: scan, and flood-fill each new island with dfs (same order as the lesson's code).
export const islands = (() => {
  const g = ['##..#.', '#..##.', '...#..', '##...#'];
  const R = g.length;
  const C = g[0].length;
  const id = g.map((line) => [...line].map(() => 0));
  const frames: GridFrame[] = [];
  const picture = (): Cell[][] => g.map((line, r) => [...line].map((ch, c) => (id[r][c] ? id[r][c] : ch === '#' ? '#' : null)));
  const markAll = (cur: [number, number] | null, doneUpTo: number): Record<string, Mark> => {
    const m: Record<string, Mark> = {};
    id.forEach((line, r) =>
      line.forEach((v, c) => {
        if (v && v <= doneUpTo) m[`${r},${c}`] = 'done';
        else if (v) m[`${r},${c}`] = 'sel';
      }),
    );
    if (cur) m[`${cur[0]},${cur[1]}`] = 'cur';
    return m;
  };
  let count = 0;
  const dfs = (r: number, c: number, first: boolean): number => {
    id[r][c] = count;
    frames.push({ g: picture(), mark: markAll([r, c], count - 1), note: first ? `掃到 (${r}, ${c})：還沒走過的陸地，發現第 ${count} 座島，從這裡開始 dfs。` : `dfs 走到 (${r}, ${c})，標記成第 ${count} 座島。` });
    let area = 1;
    for (let d = 0; d < 4; d++) {
      const nr = r + dr[d];
      const nc = c + dc[d];
      if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
      if (g[nr][nc] !== '#' || id[nr][nc]) continue;
      area += dfs(nr, nc, false);
    }
    return area;
  };
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++)
      if (g[r][c] === '#' && !id[r][c]) {
        count++;
        const area = dfs(r, c, true);
        frames.push({ g: picture(), mark: markAll(null, count), note: `第 ${count} 座島走完了，面積是 ${area}。回到外面的迴圈繼續往後掃。` });
      }
  frames[frames.length - 1].note += `一共 ${count} 座島。`;
  return grid('找出連在一起的島：每格的數字是第幾座島', frames);
})();

// Reachability from 1: edges 1-2, 2-3, 1-4, 5-6, 6-7.
export const reach: GraphFig = {
  kind: 'graph',
  caption: '從 1 號出發做 DFS',
  width: 520,
  height: 190,
  nodes: [
    { id: '1', x: 50, y: 95 },
    { id: '2', x: 150, y: 40 },
    { id: '3', x: 250, y: 40 },
    { id: '4', x: 150, y: 150 },
    { id: '5', x: 340, y: 95 },
    { id: '6', x: 440, y: 40 },
    { id: '7', x: 440, y: 150 },
  ],
  edges: [
    { a: '1', b: '2' },
    { a: '2', b: '3' },
    { a: '1', b: '4' },
    { a: '5', b: '6' },
    { a: '6', b: '7' },
  ],
  frames: [
    { mark: { '1': 'sel' }, tag: { '1': '第 1' }, note: 'dfs(1)：把 1 標記成走過。它的鄰居依序是 2、4。' },
    { mark: { '1': 'cur', '2': 'sel' }, edgeMark: { '1-2': 'cur' }, tag: { '1': '第 1', '2': '第 2' }, note: '2 還沒走過，呼叫 dfs(2)。1 停在這裡等它回來。' },
    { mark: { '1': 'cur', '2': 'cur', '3': 'sel' }, edgeMark: { '1-2': 'cur', '2-3': 'cur' }, tag: { '1': '第 1', '2': '第 2', '3': '第 3' }, note: '2 的鄰居 1 已經走過，3 還沒有，呼叫 dfs(3)。' },
    { mark: { '1': 'cur', '2': 'done', '3': 'done' }, edgeMark: { '1-2': 'done', '2-3': 'done' }, tag: { '1': '第 1', '2': '第 2', '3': '第 3' }, note: '3 的鄰居都走過了，dfs(3) 結束，回到 2；2 也沒有別的鄰居，回到 1。這就是「退回岔路口」。' },
    { mark: { '1': 'cur', '2': 'done', '3': 'done', '4': 'sel' }, edgeMark: { '1-2': 'done', '2-3': 'done', '1-4': 'cur' }, tag: { '1': '第 1', '2': '第 2', '3': '第 3', '4': '第 4' }, note: '1 的下一個鄰居 4 還沒走過，呼叫 dfs(4)。' },
    { mark: { '1': 'done', '2': 'done', '3': 'done', '4': 'done', '5': 'dim', '6': 'dim', '7': 'dim' }, edgeMark: { '1-2': 'done', '2-3': 'done', '1-4': 'done', '5-6': 'dim', '6-7': 'dim' }, tag: { '1': '第 1', '2': '第 2', '3': '第 3', '4': '第 4' }, note: '全部回到 1，dfs(1) 結束。走得到的是 1、2、3、4；5、6、7 和 1 沒有相連，走不到。' },
  ],
};

// Every path from the top-left to the bottom-right of a 3 x 3 grid, each cell at most once.
export const paths = (() => {
  const N = 3;
  const seen = Array.from({ length: N }, () => Array(N).fill(false));
  const route: [number, number][] = [[0, 0]];
  const found: [number, number][][] = [];
  seen[0][0] = true;
  const go = (r: number, c: number) => {
    if (r === N - 1 && c === N - 1) {
      found.push(route.map((p) => [...p] as [number, number]));
      return;
    }
    for (let d = 0; d < 4; d++) {
      const nr = r + dr[d];
      const nc = c + dc[d];
      if (nr < 0 || nr >= N || nc < 0 || nc >= N || seen[nr][nc]) continue;
      seen[nr][nc] = true;
      route.push([nr, nc]);
      go(nr, nc);
      route.pop();
      seen[nr][nc] = false;
    }
  };
  go(0, 0);
  const frames: GridFrame[] = found.map((p, k) => {
    const g: Cell[][] = Array.from({ length: N }, () => Array(N).fill(null));
    const mark: Record<string, Mark> = {};
    p.forEach(([r, c], i) => {
      g[r][c] = i;
      mark[`${r},${c}`] = i === p.length - 1 ? 'done' : 'sel';
    });
    let note = `第 ${k + 1} 條路，走了 ${p.length - 1} 步。`;
    if (k === 0) note = `格子裡的數字是第幾步走到。${note}走到右下角就找到一條路；回頭時把格子還原，換別的方向繼續試。`;
    if (k === found.length - 1) note += `一共 ${found.length} 條路。`;
    return { g, mark, note };
  });
  return grid('回溯：列出所有路徑（3 × 3）', frames);
})();
