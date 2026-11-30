// 圖解 for 二分搜 (c/08-binary-search).
import { grid, row } from '../../lib/figures.ts';
import type { Cell, GridFrame, Mark, RowFrame } from '../../lib/figures.ts';

// First position with a[i] >= 10 in 1 3 3 5 8 9 12 15; hi starts outside, at n.
export const firstAtLeast = (() => {
  const a = [1, 3, 3, 5, 8, 9, 12, 15];
  const x = 10;
  const cells: Cell[] = [...a, null];
  let lo = 0;
  let hi = a.length;
  const out = (from: number, to: number): Record<number, Mark> => {
    const m: Record<number, Mark> = { [a.length]: 'dim' };
    a.forEach((_, i) => {
      if (i < from || i > to) m[i] = 'dim';
    });
    return m;
  };
  const frames: RowFrame[] = [{ a: cells, mark: out(lo, hi), ptr: { lo, hi }, note: `找第一個 ≥ ${x} 的位置。答案一直保持在 lo 到 hi 之間；hi 從 n = 8（陣列外面）開始，代表「全部都不符合」。` }];
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    const ok = a[mid] >= x;
    frames.push({
      a: cells,
      mark: { ...out(lo, hi), [mid]: 'cur' },
      ptr: { lo, mid, hi },
      note: `mid = (${lo} + ${hi}) / 2 = ${mid}，a[${mid}] = ${a[mid]} ${ok ? `≥ ${x}，mid 可能就是答案，答案也可能更左邊：hi = mid = ${mid}。` : `< ${x}，mid 不符合，答案一定在右邊：lo = mid + 1 = ${mid + 1}。`}`,
    });
    if (ok) hi = mid;
    else lo = mid + 1;
  }
  frames.push({ a: cells, mark: { ...out(lo, lo), [lo]: 'done' }, ptr: { lo, hi }, note: `lo 和 hi 都是 ${lo}，範圍只剩一個位置：第一個 ≥ ${x} 的是 a[${lo}] = ${a[lo]}。` });
  return row('第一個 ≥ 10 的位置', frames);
})();

export const bounds = row('lower_bound 和 upper_bound（x = 3）', [
  {
    a: [1, 3, 3, 3, 5, 8, null],
    mark: { 1: 'sel', 2: 'sel', 3: 'sel', 6: 'dim' },
    ptr: { lower_bound: 1, upper_bound: 4 },
    note: 'lower_bound 是第一個 ≥ 3 的位置 1，upper_bound 是第一個 > 3 的位置 4。中間的 1、2、3 剛好是所有的 3：3 出現 4 − 1 = 3 次。',
  },
]);

// Binary search on the answer: the smallest truck capacity that needs at most 3 trucks.
export const trucks = (() => {
  const w = [4, 8, 2, 7, 5, 3, 6];
  const k = 3;
  const load = (cap: number) => {
    const which: number[] = [];
    let t = 1;
    let sum = 0;
    for (const x of w) {
      if (sum + x > cap) {
        t++;
        sum = 0;
      }
      sum += x;
      which.push(t);
    }
    return which;
  };
  const tone: Mark[] = ['sel', 'cur', 'done'];
  const picture = (which: number[], note: string): GridFrame => ({
    g: [w, which],
    mark: Object.fromEntries(which.flatMap((t, i) => [[`0,${i}`, tone[(t - 1) % 3]], [`1,${i}`, tone[(t - 1) % 3]]])),
    note,
  });
  let lo = Math.max(...w);
  let hi = w.reduce((s, x) => s + x, 0);
  const frames: GridFrame[] = [];
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    const which = load(mid);
    const need = which[which.length - 1];
    const ok = need <= k;
    frames.push(picture(which, `答案在 ${lo} 到 ${hi} 之間。試容量 ${mid}：照順序裝，要 ${need} 台車，${ok ? `不超過 ${k} 台，夠用，答案可能更小：hi = ${mid}。` : `超過 ${k} 台，不夠用，答案一定更大：lo = ${mid + 1}。`}`));
    if (ok) hi = mid;
    else lo = mid + 1;
  }
  const which = load(lo);
  frames.push(picture(which, `lo = hi = ${lo}：最小的容量是 ${lo}，裝成 ${which[which.length - 1]} 台。`));
  return grid('對答案二分搜：卡車的容量至少要多少（k = 3）', frames, { rowNames: ['重量', '第幾台'] });
})();
