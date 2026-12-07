// 圖解 for the editorial of 石窟探險 (2022-10-3).
import type { Mark, TreeFig, TreeFrame, TreeNode } from '../../../lib/figures.ts';

// Sample 3, read with explore(parent) as in the editorial: one frame per number
// read. Every number is a node, dead ends (0) included. Under a room: the
// difference it adds to total.
export const explore = (() => {
  const input = '2 0 9 4 0 0 0 1 0 0 0';
  const nums = input.split(' ').map(Number);
  const side = (count: number, i: number) => (count === 2 ? ['左', '右'] : ['左', '中', '右'])[i];
  const nodes: TreeNode[] = [];
  const room = new Map<string, number>();
  const notes: string[] = [];
  // finishedAt[id] = the frame after which every branch of that room has been read.
  const finishedAt = new Map<string, number>();
  const finishedIn: string[][] = [];
  const sub: Record<string, string>[] = [];
  const cur: Record<string, string> = {};
  let at = 0;
  let total = 0;
  const go = (parent: number, parentId?: string, branch?: string) => {
    const id = `n${nodes.length}`;
    const v = nums[at++];
    nodes.push({ id, label: String(v), ...(parentId ? { parent: parentId } : {}) });
    const from = parentId ? `石室 ${parent} 的${branch}分支` : '';
    if (v === 0) {
      notes.push(`讀到 0：${from}是死路，直接回去。`);
      sub.push({ ...cur });
      finishedIn.push([]);
      return;
    }
    room.set(id, v);
    const b = v % 2 === 0 ? 2 : 3;
    const kind = `${v} 是${b === 2 ? '偶數' : '奇數'}，有 ${b} 條分支。`;
    if (parent === 0) notes.push(`explore(0) 讀到 ${v}：入口的石室。parent 是 0，不加。${kind}石室下面會記著它加進 total 的編號差。`);
    else {
      const d = Math.abs(v - parent);
      total += d;
      cur[id] = `+${d}`;
      notes.push(`讀到 ${v}：${from}通到石室 ${v}，和 ${parent} 直接相連，total += |${v} − ${parent}| = ${d}，total = ${total}。${kind}`);
    }
    sub.push({ ...cur });
    finishedIn.push([]);
    for (let i = 0; i < b; i++) go(v, id, side(b, i));
    finishedAt.set(id, notes.length - 1);
    finishedIn[notes.length - 1].push(id);
  };
  go(0);

  const frames: TreeFrame[] = notes.map((note, t) => {
    const show = nodes.slice(0, t + 1).map((x) => x.id);
    const mark: Record<string, Mark> = {};
    for (const id of show) {
      if (!room.has(id)) mark[id] = 'dim';
      else mark[id] = finishedAt.get(id)! <= t ? 'done' : 'cur';
    }
    mark[show[t]] = 'sel';
    const back = finishedIn[t].map((id) => room.get(id)!);
    let text = note;
    if (t === notes.length - 1) text += `石室 ${back.join('、')} 的分支依序走完，explore(0) 結束，total = ${total}。`;
    else if (back.length) {
      const last = finishedIn[t][finishedIn[t].length - 1];
      const up = nodes.find((x) => x.id === last)!.parent!;
      text += `石室 ${back.join('、')} 的分支都走完了，退回石室 ${room.get(up)}。`;
    }
    return { show, mark, sub: sub[t], note: text };
  });
  return { kind: 'tree', caption: `邊讀邊走：${input}（範例 3）`, round: true, nodes, frames } as TreeFig;
})();
