// 圖解 for the editorial of DF-expression (2018-10-3).
import type { Mark, TreeFig, TreeFrame, TreeNode } from '../../../lib/figures.ts';

// Sample 2: count(size) as in the editorial, with the global pos. Every call
// reads one character, so the calls appear in the order of the string. Under a
// call: the character it read and what it returned.
export const dfCount = (() => {
  const s = '212001001';
  const n = 4;
  const corner = ['左上', '右上', '左下', '右下'];
  const nodes: TreeNode[] = [];
  const frames: TreeFrame[] = [];
  const called: string[] = [];
  const open = new Set<string>();
  const sub: Record<string, string> = {};
  const done = new Set<string>();
  let pos = 0;
  const snap = (now: string, note: string) => {
    const mark: Record<string, Mark> = {};
    for (const id of called) mark[id] = done.has(id) ? 'done' : 'cur';
    mark[now] = 'sel';
    frames.push({ show: [...called], mark, sub: { ...sub }, note });
  };
  const count = (size: number, parent?: string, which?: number): number => {
    const id = `n${nodes.length}`;
    nodes.push({ id, label: `count(${size})`, ...(parent ? { parent } : {}) });
    called.push(id);
    const p = pos;
    const c = s[pos];
    pos++;
    const who = which === undefined ? `count(${size})` : `${corner[which]} count(${size})`;
    const read = `${who} 讀 s[${p}] = ${c}`;
    if (c === '0' || c === '1') {
      const v = c === '0' ? 0 : size * size;
      sub[id] = `${c} → ${v}`;
      done.add(id);
      snap(id, `${read}：整塊${c === '0' ? '白，回傳 0' : `黑，回傳 ${size} × ${size} = ${v}`}。pos 變成 ${pos}。`);
      return v;
    }
    open.add(id);
    sub[id] = `${c} → …`;
    snap(id, `${read}：這塊 ${size} × ${size} 不是同一色，要接著讀四塊邊長 ${size / 2} 的。pos 變成 ${pos}。${parent ? '' : '方框下面是這次讀到的字元，箭頭後面是回傳的黑色格數。'}`);
    const got = [0, 1, 2, 3].map((k) => count(size / 2, id, k));
    const v = got.reduce((a, b) => a + b, 0);
    open.delete(id);
    sub[id] = `${c} → ${v}`;
    done.add(id);
    const next = which !== undefined && which < 3 ? `，正好是${corner[which + 1]}那塊的開頭` : pos === s.length ? '，整個字串剛好讀完' : '';
    snap(id, `四塊都讀完了，${who} 回傳 ${got.join(' + ')} = ${v}。pos 停在 ${pos}${next}。`);
    return v;
  };
  const ans = count(n);
  frames[frames.length - 1].note += `答案是 ${ans}。`;
  return { kind: 'tree', caption: `count(${n}) 讀 ${s}（範例 2）`, nodes, frames } as TreeFig;
})();
