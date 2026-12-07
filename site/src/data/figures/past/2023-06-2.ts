// 圖解 for the editorial of 特殊位置 (2023-06-2).
import { grid } from '../../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../../lib/figures.ts';

// Sample 2, one position per frame: the cells of its diamond that are inside
// the matrix are added up, and the sum's last digit is compared with x.
export const diamond = (() => {
  const a = [
    [1, 2, 3],
    [4, 1, 6],
    [2, 8, 9],
  ];
  const n = 3;
  const m = 3;
  const found: [number, number][] = [];
  const frames: GridFrame[] = [];
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const x = a[i][j];
      const terms: number[] = [];
      const far: string[] = [];
      let outside = 0;
      const mark: Record<string, Mark> = {};
      for (let r = i - x; r <= i + x; r++)
        for (let c = j - x; c <= j + x; c++) {
          const d = Math.abs(r - i) + Math.abs(c - j);
          if (r < 0 || r >= n || c < 0 || c >= m) {
            if (d <= x) outside++;
            continue;
          }
          if (d > x) {
            far.push(`(${r}, ${c})`);
            continue;
          }
          terms.push(a[r][c]);
          mark[`${r},${c}`] = 'sel';
        }
      const sum = terms.reduce((s, v) => s + v, 0);
      const special = sum % 10 === x;
      mark[`${i},${j}`] = 'cur';
      let note = `(${i}, ${j}) 的數字 x = ${x}。`;
      if (terms.length === n * m) note += `距離 ${x} 以內包含整個矩陣，`;
      else {
        if (outside) note += `菱形超出矩陣的部分跳過。`;
        if (far.length) note += `${far.join('、')} 在矩陣裡，但距離超過 ${x}，不算。`;
      }
      note += `總和 ${terms.join(' + ')} = ${sum}，除以 10 餘 ${sum % 10}，`;
      note += special ? `等於 x，是特殊位置。` : `不等於 ${x}。`;
      if (special) found.push([i, j]);
      frames.push({ g: a as Cell[][], mark, note });
    }
  const mark: Record<string, Mark> = {};
  for (const [r, c] of found) mark[`${r},${c}`] = 'done';
  frames.push({
    g: a as Cell[][],
    mark,
    note: `${n * m} 個位置都檢查完，特殊位置是 ${found.map(([r, c]) => `(${r}, ${c})`).join('、')}。檢查是一列一列、由左到右進行的，找到的順序就是輸出要的順序：先印個數 ${found.length}，再印 ${found.map(([r, c]) => `${r} ${c}`).join('、')}，和範例輸出一樣。`,
  });
  return grid('範例 2：每個位置的菱形和餘數', frames);
})();
