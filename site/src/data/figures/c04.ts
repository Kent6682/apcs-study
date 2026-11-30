// 圖解 for 佇列 queue 與 BFS (c/04-queue-bfs).
import { grid, row } from '../../lib/figures.ts';
import type { Cell, GridFrame, Mark, RowFrame } from '../../lib/figures.ts';

// The card game with 7 cards: drop the front card, move the next one to the back.
export const cards = (() => {
  let q = [1, 2, 3, 4, 5, 6, 7];
  const dropped: number[] = [];
  const frames: RowFrame[] = [];
  while (q.length > 1) {
    frames.push({
      a: [...q],
      mark: { 0: 'bad', 1: 'sel' },
      ptr: { front: 0 },
      note: `${dropped.length === 0 ? '1 到 7 號依序排好，1 號在最前面。' : ''}最前面的 ${q[0]} 丟掉，下一張 ${q[1]} 移到最後面。`,
    });
    dropped.push(q[0]);
    q = [...q.slice(2), q[1]];
  }
  frames.push({ a: q, mark: { 0: 'done' }, ptr: { front: 0 }, note: `只剩一張 ${q[0]}。丟掉的順序是 ${dropped.join(' ')}。` });
  return row('紙牌遊戲：queue 先進先出', frames);
})();

// BFS on the maze of the lesson, one distance layer per step.
export const bfs = (() => {
  const maze = ['S......', '.#####.', '.......', '.#####.', '......G'];
  const R = maze.length;
  const C = maze[0].length;
  const dist = maze.map((line) => [...line].map(() => -1));
  const dr = [-1, 1, 0, 0];
  const dc = [0, 0, -1, 1];
  const q: [number, number][] = [[0, 0]];
  dist[0][0] = 0;
  while (q.length) {
    const [r, c] = q.shift()!;
    for (let d = 0; d < 4; d++) {
      const nr = r + dr[d];
      const nc = c + dc[d];
      if (nr < 0 || nr >= R || nc < 0 || nc >= C || maze[nr][nc] === '#' || dist[nr][nc] !== -1) continue;
      dist[nr][nc] = dist[r][c] + 1;
      q.push([nr, nc]);
    }
  }
  const goal = dist[R - 1][C - 1];
  const frames: GridFrame[] = [];
  for (let k = 0; k <= goal; k++) {
    const g: Cell[][] = maze.map((line, r) => [...line].map((ch, c) => (ch === '#' ? '#' : dist[r][c] !== -1 && dist[r][c] <= k ? dist[r][c] : ch === 'G' ? 'G' : null)));
    const mark: Record<string, Mark> = {};
    let layer = 0;
    dist.forEach((line, r) =>
      line.forEach((v, c) => {
        if (v === -1 || v > k) return;
        mark[`${r},${c}`] = v === k ? 'cur' : 'done';
        if (v === k) layer++;
      }),
    );
    let note: string;
    if (k === 0) note = '起點 S 的步數是 0，放進 queue。';
    else note = `取出所有步數 ${k - 1} 的格子，它們還沒走過的鄰居就是步數 ${k} 的格子，一共 ${layer} 格，放進 queue。`;
    if (k === goal) note += `第一次走到 G：最少 ${goal} 步。`;
    frames.push({ g, mark, note });
  }
  return grid('BFS：一層一層往外擴散', frames, { index: false, width: 2.2 });
})();
