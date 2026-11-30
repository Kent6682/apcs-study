// 圖解 for 堆疊 stack (c/03-stack).
import { grid, row } from '../../lib/figures.ts';
import type { Cell, GridFrame, Mark, RowFrame } from '../../lib/figures.ts';

const top = (st: Cell[]) => ({ top: st.length - 1 });

export const brackets = (() => {
  const frames: RowFrame[] = [];
  const pair: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
  const runOne = (s: string) => {
    const st: string[] = [];
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      const where = `${s}：讀到第 ${i} 個字元 ${ch}。`;
      if ('([{'.includes(ch)) {
        st.push(ch);
        frames.push({ a: [...st], mark: { [st.length - 1]: 'cur' }, ptr: top(st), note: `${where}左括號，放進 stack 等待。` });
      } else if (st.length && st[st.length - 1] === pair[ch]) {
        st.pop();
        frames.push({ a: [...st], ptr: st.length ? top(st) : {}, note: `${where}最上面是 ${pair[ch]}，種類對上了，配成一對，pop 拿掉。` });
      } else {
        frames.push({ a: [...st], mark: { [st.length - 1]: 'bad' }, ptr: top(st), note: `${where}最上面是 ${st[st.length - 1]}，和 ${ch} 對不上，配對失敗。` });
        return;
      }
    }
    frames[frames.length - 1].note += st.length === 0 ? '全部讀完，stack 也空了：配對成功。' : '讀完了，stack 還有左括號沒配到：配對失敗。';
  };
  runOne('([]{})');
  runOne('([)]');
  return row('括號配對：([]{}) 和 ([)]', frames, { stack: true });
})();

export const postfix = (() => {
  const tokens = '5 1 2 + 4 * + 3 -'.split(' ');
  const st: number[] = [];
  const frames: RowFrame[] = [];
  for (const tk of tokens) {
    if ('+-*'.includes(tk)) {
      const b = st.pop()!;
      const a = st.pop()!;
      const v = tk === '+' ? a + b : tk === '-' ? a - b : a * b;
      st.push(v);
      const op = tk === '*' ? '×' : tk === '-' ? '−' : '+';
      frames.push({ a: [...st], mark: { [st.length - 1]: 'cur' }, ptr: top(st), note: `遇到 ${tk}：先拿出來的 ${b} 是右邊的數，再拿出 ${a}，算 ${a} ${op} ${b} = ${v}，放回去。` });
    } else {
      st.push(Number(tk));
      frames.push({ a: [...st], mark: { [st.length - 1]: 'cur' }, ptr: top(st), note: `遇到數字 ${tk}，放進 stack。` });
    }
  }
  frames[frames.length - 1].note += `全部讀完，stack 裡只剩答案 ${st[0]}。`;
  return row('計算後序運算式 5 1 2 + 4 * + 3 -', frames, { stack: true });
})();

// Next greater element with a monotonic stack, right to left over 2 7 3 5 4 6.
export const mono = (() => {
  const a = [2, 7, 3, 5, 4, 6];
  const ans: Cell[] = a.map(() => null);
  const st: number[] = [];
  const frames: GridFrame[] = [];
  const picture = (i: number, marks: Record<string, Mark>, note: string): GridFrame => ({ g: [a, [...ans], st.length ? [...st] : []], mark: { [`0,${i}`]: 'cur', ...marks }, note });
  for (let i = a.length - 1; i >= 0; i--) {
    const popped: number[] = [];
    while (st.length && st[st.length - 1] <= a[i]) popped.push(st.pop()!);
    if (popped.length) {
      const before = [...st, ...[...popped].reverse()];
      frames.push({
        g: [a, [...ans], before],
        mark: { [`0,${i}`]: 'cur', ...Object.fromEntries(popped.map((_, k) => [`2,${before.length - 1 - k}`, 'bad' as Mark])) },
        note: `處理 a[${i}] = ${a[i]}：stack 上面的 ${popped.join('、')} 都不比 ${a[i]} 大，以後也不會是任何數的答案，全部拿掉。`,
      });
    }
    ans[i] = st.length ? st[st.length - 1] : '無';
    const said = st.length ? `最上面的 ${st[st.length - 1]} 就是 a[${i}] 右邊第一個更大的數` : 'stack 空了，右邊沒有更大的數';
    st.push(a[i]);
    frames.push(picture(i, { [`1,${i}`]: 'done', [`2,${st.length - 1}`]: 'sel' }, `${popped.length ? '' : `處理 a[${i}] = ${a[i]}：`}${said}。再把 ${a[i]} 放進 stack，留給左邊的數。`));
  }
  frames[frames.length - 1].note += '每個數只進出 stack 一次。';
  return grid('單調堆疊：從右往左找右邊第一個更大的數', frames, { rowNames: ['a', '答案', 'stack'] });
})();
