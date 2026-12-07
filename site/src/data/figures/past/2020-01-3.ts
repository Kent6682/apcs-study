// 圖解 for the editorial of 砍樹 (2020-01-3).
import { grid } from '../../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../../lib/figures.ts';

// A made-up forest (in sample 1 the stack never holds more than one tree, so
// the while loop never cuts twice in a row). The editorial's loop, one frame
// per check of the top of the stack. Trees are named by index, as in the code.
export const cutting = (() => {
  const L = 14;
  const c = [1, 3, 6, 8, 11, 13];
  const h = [3, 4, 3, 9, 2, 6];
  const n = c.length;
  const gone = new Set<number>();
  const st: number[] = [];
  const frames: GridFrame[] = [];
  let cut = 0;
  let tallest = 0;
  const tree = (k: number) => `樹 ${k}（位置 ${c[k]}）`;
  for (let i = 0; i < n; i++) {
    st.push(i);
    const right = i + 1 < n ? c[i + 1] : L;
    const rightName = i + 1 < n ? tree(i + 1) : `右邊界 ${L}`;
    let again = false;
    while (st.length) {
      const k = st[st.length - 1];
      const below = st.length >= 2 ? st[st.length - 2] : -1;
      const left = below >= 0 ? c[below] : 0;
      const leftName = below >= 0 ? tree(below) : '左邊界 0';
      const canLeft = c[k] - h[k] >= left;
      const canRight = c[k] + h[k] <= right;
      const ok = canLeft || canRight;

      const mark: Record<string, Mark> = {};
      for (const j of gone) {
        mark[`0,${j}`] = 'dim';
        mark[`1,${j}`] = 'dim';
      }
      for (const j of [below, i + 1]) {
        if (j < 0 || j >= n) continue;
        mark[`0,${j}`] = 'sel';
        mark[`1,${j}`] = 'sel';
      }
      mark[`0,${k}`] = ok ? 'bad' : 'cur';
      mark[`1,${k}`] = ok ? 'bad' : 'cur';
      mark[`2,${st.length - 1}`] = ok ? 'bad' : 'cur';
      if (st.length >= 2) mark[`2,${st.length - 2}`] = 'sel';

      const head = again ? `樹 ${k} 的右邊空出來了，右邊最近的變成${rightName}，再看一次。` : `把樹 ${i} 放進堆疊。左邊最近的是${leftName}，右邊最近的是${rightName}。`;
      const fall = (d: number, limit: number, name: string, side: string) => {
        const end = c[k] + d * h[k];
        const fits = d < 0 ? end >= limit : end <= limit;
        if (!fits) return `往${side}倒到 ${end < 0 ? `−${-end}` : end}，會${name.startsWith('樹') ? `壓到${name}` : `超出${name}`}`;
        return `往${side}倒蓋住 ${Math.min(c[k], end)} 到 ${Math.max(c[k], end)}${end === limit && name.startsWith('樹') ? `，${name.split('（')[0]} 剛好在端點上，不算壓到` : ''}，可以砍`;
      };
      let say: string;
      if (canLeft) say = `${fall(-1, left, leftName, '左')}。`;
      else if (canRight) say = `${fall(-1, left, leftName, '左')}；${fall(1, right, rightName, '右')}。`;
      else say = `${fall(-1, left, leftName, '左')}；${fall(1, right, rightName, '右')}。兩邊都不行，留在堆疊裡。`;
      let note = `${head}樹 ${k} 高 ${h[k]}：${say}`;

      frames.push({ g: [c, h, [...st]] as Cell[][], mark, note });
      if (!ok) break;
      st.pop();
      gone.add(k);
      cut++;
      tallest = Math.max(tallest, h[k]);
      note = `拿出堆疊，cut = ${cut}，tallest = ${tallest}。`;
      if (!st.length) note += '堆疊空了。';
      frames[frames.length - 1].note += note;
      again = true;
    }
  }
  frames[frames.length - 1].note += `全部處理完：砍掉 ${cut} 棵，最高的是 ${tallest}。`;
  return grid(`由左到右用堆疊處理（自己編的例子，L = ${L}）`, frames, { rowNames: ['位置 c', '高度 h', '堆疊'] });
})();
