// 圖解 for 動態規劃入門 (d/04-dp-intro).
import { grid, row } from '../../lib/figures.ts';
import type { Cell, GridFrame, Mark, RowFrame } from '../../lib/figures.ts';

export const stairs = (() => {
  const N = 6;
  const dp: Cell[] = Array(N + 1).fill(null);
  dp[0] = 1;
  dp[1] = 1;
  const frames: RowFrame[] = [{ a: [...dp], mark: { 0: 'done', 1: 'done' }, note: 'dp[i] 是走到第 i 階的走法數。起點：dp[0] = dp[1] = 1。' }];
  for (let i = 2; i <= N; i++) {
    dp[i] = (dp[i - 1] as number) + (dp[i - 2] as number);
    frames.push({ a: [...dp], mark: { [i - 1]: 'sel', [i - 2]: 'sel', [i]: 'cur' }, note: `最後一步從第 ${i - 1} 階或第 ${i - 2} 階上來：dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}。` });
  }
  frames[frames.length - 1].note += '每一格只算一次，記在表格裡。';
  return row('爬樓梯：由小到大填表', frames);
})();

// Paths in a 3 x 4 grid moving right or down; (1, 1) is blocked.
export const gridPaths = (() => {
  const R = 3;
  const C = 4;
  const block = (r: number, c: number) => r === 1 && c === 1;
  const dp: Cell[][] = Array.from({ length: R }, (_, r) => Array.from({ length: C }, (_, c) => (block(r, c) ? '#' : null)));
  const val = (r: number, c: number) => (r < 0 || c < 0 || block(r, c) ? 0 : (dp[r][c] as number));
  const frames: GridFrame[] = [];
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) {
      const mark: Record<string, Mark> = { '1,1': 'bad' };
      let note: string;
      if (block(r, c)) {
        note = '障礙物：走不到這裡，當成 0 種走法。';
        mark['1,1'] = 'cur';
      } else if (r === 0 && c === 0) {
        dp[r][c] = 1;
        mark['0,0'] = 'cur';
        note = '起點 dp[0][0] = 1。';
      } else {
        const up = val(r - 1, c);
        const left = val(r, c - 1);
        dp[r][c] = up + left;
        if (r > 0 && !block(r - 1, c)) mark[`${r - 1},${c}`] = 'sel';
        if (c > 0 && !block(r, c - 1)) mark[`${r},${c - 1}`] = 'sel';
        mark[`${r},${c}`] = 'cur';
        const parts = [r > 0 ? (block(r - 1, c) ? '上面是障礙物（0）' : `上面 ${up}`) : '上面沒有格子（0）', c > 0 ? (block(r, c - 1) ? '左邊是障礙物（0）' : `左邊 ${left}`) : '左邊沒有格子（0）'];
        note = `dp[${r}][${c}] = ${parts.join(' + ')} = ${dp[r][c]}。`;
      }
      frames.push({ g: dp.map((x) => [...x]), mark, note });
    }
  frames[frames.length - 1].note += '右下角是 4 種走法。';
  return grid('網格的走法：上面加左邊', frames);
})();

// Fewest coins for 0..6 with coins 1, 3, 4.
export const coins = (() => {
  const X = 6;
  const cs = [1, 3, 4];
  const dp: Cell[] = Array(X + 1).fill(null);
  dp[0] = 0;
  const frames: RowFrame[] = [{ a: [...dp], mark: { 0: 'done' }, note: 'dp[x] 是湊出 x 元最少要幾枚。起點 dp[0] = 0。' }];
  for (let x = 1; x <= X; x++) {
    const tries = cs.filter((c) => c <= x).map((c) => ({ c, v: (dp[x - c] as number) + 1 }));
    dp[x] = Math.min(...tries.map((t) => t.v));
    const mark: Record<number, Mark> = { [x]: 'cur' };
    tries.forEach((t) => (mark[x - t.c] = 'sel'));
    frames.push({ a: [...dp], mark, note: `${tries.map((t) => `最後一枚 ${t.c} 元：dp[${x - t.c}] + 1 = ${t.v}`).join('；')}。取最小的，dp[${x}] = ${dp[x]}。` });
  }
  frames[frames.length - 1].note += '貪心會用 3 枚，DP 試遍了最後一枚的每一種可能，找到 2 枚（3 + 3）。';
  return row('最少的硬幣（1、3、4 元）', frames);
})();
