// 圖解 for 前綴和與差分 (d/03-prefix-sum).
import { GAP, grid, marks, range } from '../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../lib/figures.ts';

// a[1..6] = 3 1 4 1 5 9 and its prefix sums.
export const prefix = (() => {
  const a = [3, 1, 4, 1, 5, 9];
  const P = [0];
  a.forEach((x) => P.push(P[P.length - 1] + x));
  const g: Cell[][] = [[GAP, ...a], P];
  const query = (l: number, r: number): GridFrame => {
    const mark: Record<string, Mark> = { [`1,${r}`]: 'sel', [`1,${l - 1}`]: 'bad' };
    for (let i = l; i <= r; i++) mark[`0,${i}`] = 'cur';
    return { g, mark, note: `第 ${l} 到 ${r} 個：P[${r}] − P[${l - 1}] = ${P[r]} − ${P[l - 1]} = ${P[r] - P[l - 1]}，就是 ${a.slice(l - 1, r).join(' + ')}。` };
  };
  return grid(
    '區間總和 = P[r] − P[l − 1]',
    [{ g, note: 'P[i] 是前 i 個數的總和：P[i] = P[i − 1] + a[i]，P[0] = 0。算一遍是 O(n)。' }, query(1, 3), query(2, 5), query(4, 6)],
    { rowNames: ['a', 'P'] },
  );
})();

// Rectangle rows 2-3, columns 2-4 of the 3 x 4 table 1..12 (1-based).
export const prefix2d = (() => {
  const g: Cell[][] = [range(1, 4), range(5, 4), range(9, 4)];
  const inTarget = (r: number, c: number) => r >= 1 && c >= 1;
  const frames: GridFrame[] = [
    { g, mark: marks(g, (_, r, c) => (inTarget(r, c) ? 'cur' : undefined)), note: '要算第 2 到 3 列、第 2 到 4 行的總和：6 + 7 + 8 + 10 + 11 + 12 = 54。' },
    { g, mark: marks(g, (_, r, c) => (inTarget(r, c) ? 'cur' : 'sel')), note: '先拿 S[3][4]：從左上角到 (3, 4) 的長方形，也就是整張表，總和 78。多算了第 1 列和第 1 行。' },
    { g, mark: marks(g, (_, r, c) => (inTarget(r, c) ? 'cur' : r === 0 ? 'bad' : 'sel')), note: '減掉上面一塊 S[1][4] = 1 + 2 + 3 + 4 = 10。' },
    { g, mark: marks(g, (_, r, c) => (inTarget(r, c) ? 'cur' : 'bad')), note: '再減掉左邊一塊 S[3][1] = 1 + 5 + 9 = 15。左上角的 1 同時在兩塊裡，被減了兩次。' },
    { g, mark: marks(g, (_, r, c) => (inTarget(r, c) ? 'cur' : r === 0 && c === 0 ? 'done' : 'bad')), note: '把左上角 S[1][1] = 1 加回來一次：78 − 10 − 15 + 1 = 54。' },
  ];
  return grid('二維前綴和：減掉上面和左邊，左上角加回來', frames, { rowNames: ['1', '2', '3'], colNames: ['1', '2', '3', '4'] });
})();

// Difference array for 7 days: +10 on days 2-5, +3 on days 4-7, +6 on day 1.
export const diff = (() => {
  const n = 7;
  const D = Array(n + 1).fill(0);
  const ops: [number, number, number][] = [
    [2, 5, 10],
    [4, 7, 3],
    [1, 1, 6],
  ];
  const frames: GridFrame[] = [{ g: [[...D], []], note: `D 開到第 n + 1 = ${n + 1} 格，一開始全是 0。` }];
  for (const [l, r, v] of ops) {
    D[l - 1] += v;
    D[r] -= v;
    frames.push({
      g: [[...D], []],
      mark: { [`0,${l - 1}`]: 'cur', [`0,${r}`]: 'cur' },
      note: `第 ${l} 到 ${r} 天每天加 ${v}：不用一天一天加，只在頭尾做記號，D[${l}] += ${v}、D[${r + 1}] −= ${v}。`,
    });
  }
  const vals: number[] = [];
  let run = 0;
  for (let i = 0; i < n; i++) {
    run += D[i];
    vals.push(run);
  }
  frames.push({ g: [[...D], vals], mark: marks([[...D], vals], (_, r) => (r === 1 ? 'done' : undefined)), note: `全部記完，對 D 做一次前綴和，就得到每一天的值：${vals.join(' ')}。第 ${n + 1} 格只是用來把加上去的值減回來。` });
  return grid('差分：區間加值只改頭尾兩格', frames, { rowNames: ['D', '每天的值'], colNames: range(1, n + 1).map(String) });
})();
