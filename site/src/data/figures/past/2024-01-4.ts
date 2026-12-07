// 圖解 for the editorial of 合併成本 (2024-01-4).
import { GAP, grid } from '../../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../../lib/figures.ts';

// Sample 1, 4 1 2: cost[i][j] from short intervals to long ones, one frame per
// split point k. Row a is the input; the rows below are cost[i][·] (1-based).
export const intervals = (() => {
  const a = [4, 1, 2];
  const n = a.length;
  const pre = [0];
  for (const x of a) pre.push(pre[pre.length - 1] + x);
  const sum = (i: number, j: number) => pre[j] - pre[i - 1];
  const cost: Cell[][] = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i >= 1 && j >= i ? null : GAP)));
  for (let i = 1; i <= n; i++) cost[i][i] = 0;
  const cut: number[][] = Array.from({ length: n + 1 }, () => Array(n + 1).fill(0));
  const table = (): Cell[][] => [a, ...cost.slice(1).map((r) => r.slice(1))];
  const seg = (i: number, j: number) => (i === j ? `第 ${i} 個` : `第 ${i} 到 ${j} 個`);
  // Cell [i][j] of cost sits at row i, column j − 1 of the picture.
  const at = (i: number, j: number) => `${i},${j - 1}`;
  const only = (i: number, j: number) => Object.fromEntries(a.map((_, c) => [`0,${c}`, (c + 1 < i || c + 1 > j ? 'dim' : undefined) as Mark]).filter(([, m]) => m));

  const frames: GridFrame[] = [
    {
      g: table(),
      mark: Object.fromEntries(Array.from({ length: n }, (_, k) => [at(k + 1, k + 1), 'done' as Mark])),
      note: `第 i 列、第 j 行是 cost[i][j]。只有一個數的區間不用合併，cost[i][i] = 0。前綴和 pre 是 ${pre.join('、')}，第 i 到 k 個的和是 pre[k] − pre[i − 1]。`,
    },
  ];
  for (let len = 2; len <= n; len++)
    for (let i = 1; i + len - 1 <= n; i++) {
      const j = i + len - 1;
      let best = Infinity;
      for (let k = i; k < j; k++) {
        const L = sum(i, k);
        const R = sum(k + 1, j);
        const c = (cost[i][k] as number) + (cost[k + 1][j] as number) + Math.abs(L - R);
        const better = c < best;
        if (better) {
          best = c;
          cut[i][j] = k;
        }
        cost[i][j] = best;
        const mark: Record<string, Mark> = { ...only(i, j), [at(i, k)]: 'sel', [at(k + 1, j)]: 'sel', [at(i, j)]: 'cur' };
        const head = k === i ? `長度 ${len}，cost[${i}][${j}]。` : '';
        const tail = j - i === 1 ? `只有這一種分法，cost[${i}][${j}] = ${c}。` : k === i ? `目前最小是 ${best}。` : better ? `比之前小，換成 ${best}。` : `沒有比 ${best} 小，cost[${i}][${j}] 維持 ${best}。`;
        frames.push({
          g: table(),
          mark,
          note: `${head}分界 k = ${k}：左邊${seg(i, k)}總和 ${L}，右邊${seg(k + 1, j)}總和 ${R}。cost[${i}][${k}] + cost[${k + 1}][${j}] + |${L} − ${R}| = ${cost[i][k]} + ${cost[k + 1][j]} + ${Math.abs(L - R)} = ${c}。${tail}`,
        });
      }
    }
  // The merges of the best way, read back from the chosen split points.
  const steps = (i: number, j: number): string[] => {
    if (i === j) return [];
    const k = cut[i][j];
    return [...steps(i, k), ...steps(k + 1, j), `合併 ${sum(i, k)} 和 ${sum(k + 1, j)} 花 ${Math.abs(sum(i, k) - sum(k + 1, j))}`];
  };
  frames.push({ g: table(), mark: { [at(1, n)]: 'done' }, note: `整段合成一個的最小花費是 cost[1][${n}] = ${cost[1][n]}。照選到的分界點回推：${steps(1, n).join('，再')}。` });
  return grid('區間 DP：cost[i][j] 由短的區間算到長的（4 1 2）', frames, { rowNames: ['a', 'cost[1]', 'cost[2]', 'cost[3]'], colNames: ['1', '2', '3'] });
})();
