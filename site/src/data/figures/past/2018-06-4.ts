// 圖解 for the editorial of 反序數量 (2018-06-4).
import { GAP, grid } from '../../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../../lib/figures.ts';

// Sample 1, 4 1 5 2 2: merge sort on [lo, hi) with mid = (lo + hi) / 2. One frame
// per comparison of a merge; row a is the array, row tmp is filled at the same
// positions and copied back when the merge ends.
export const inversions = (() => {
  const a = [4, 1, 5, 2, 2];
  const n = a.length;
  let count = 0;
  const frames: GridFrame[] = [];
  const range = (lo: number, hi: number) => `${a.slice(lo, hi).join(' ')}`;

  frames.push({
    g: [[...a]],
    note: `從中間切開，一路切到每段只剩一個數，再由下往上合併。每次合併兩個排好的半邊時，順便數跨兩半的反序，count 從 0 開始。`,
  });

  const merge = (lo: number, mid: number, hi: number) => {
    const tmp: Cell[] = Array.from({ length: n }, (_, p) => (p >= lo && p < hi ? null : GAP));
    let i = lo;
    let j = mid;
    let k = lo;
    const head = `合併 ${range(lo, mid)} 和 ${range(mid, hi)}：`;
    let first = true;
    while (i < mid && j < hi) {
      const from = k;
      const mark: Record<string, Mark> = {};
      for (let p = 0; p < n; p++) if (p < lo || p >= hi || (p < i && p < mid) || (p >= mid && p < j)) mark[`0,${p}`] = 'dim';
      let note: string;
      if (a[i] <= a[j]) {
        mark[`0,${i}`] = 'cur';
        mark[`0,${j}`] = 'sel';
        note = a[i] === a[j] ? `${a[i]} 和 ${a[j]} 一樣大，用 <= 先放左邊的 ${a[i]}，不算反序。` : `${a[i]} < ${a[j]}，左邊的 ${a[i]} 不比右半剩下的數大，放進 tmp，不加 count。`;
        tmp[k++] = a[i++];
      } else {
        for (let p = i; p < mid; p++) mark[`0,${p}`] = 'sel';
        mark[`0,${j}`] = 'cur';
        const left = a.slice(i, mid);
        count += mid - i;
        const bigger = mid - i === 1 ? `左半只剩 mid − i = 1 個數 ${a[i]}，它比 ${a[j]} 大` : `左半從 ${a[i]} 開始還剩 mid − i = ${mid - i} 個數（${left.join('、')}），都比 ${a[j]} 大`;
        note = `${a[i]} > ${a[j]}，${bigger}，count 加 ${mid - i} 變成 ${count}。${a[j]} 放進 tmp。`;
        tmp[k++] = a[j++];
      }
      if (!(i < mid && j < hi)) {
        const rest = i < mid ? a.slice(i, mid) : a.slice(j, hi);
        const side = i < mid ? `右半用完了，左半剩下的 ${rest.join('、')} 直接接在後面，它和右半的反序前面已經數過了。` : `左半用完了，右半剩下的 ${rest.join('、')} 直接接在後面。`;
        while (i < mid) tmp[k++] = a[i++];
        while (j < hi) tmp[k++] = a[j++];
        note += `${side}這一段排好是 ${tmp.slice(lo, hi).join(' ')}，抄回 a。`;
      }
      for (let p = from; p < k; p++) mark[`1,${p}`] = 'done';
      frames.push({ g: [[...a], [...tmp]], mark, note: (first ? head : '') + note });
      first = false;
    }
    for (let p = lo; p < hi; p++) a[p] = tmp[p] as number;
  };

  const sortCount = (lo: number, hi: number) => {
    if (hi - lo <= 1) return;
    const mid = Math.floor((lo + hi) / 2);
    sortCount(lo, mid);
    sortCount(mid, hi);
    merge(lo, mid, hi);
  };
  sortCount(0, n);

  frames.push({ g: [[...a]], mark: Object.fromEntries(a.map((_, p) => [`0,${p}`, 'done' as Mark])), note: `整個數列排好了，count 一共是 ${count}：反序有 ${count} 對。` });
  return grid('合併排序順便數反序（4 1 5 2 2）', frames, { rowNames: ['a', 'tmp'] });
})();
