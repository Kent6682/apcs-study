// 圖解 for the editorial of 開啟寶盒 (2023-06-4).
import type { GraphFig, GraphFrame, Mark } from '../../../lib/figures.ts';

// Sample 2: keys along the bottom, boxes along the top. An arrow x → box i means
// box i needs key x (the list opens[x]). One frame per key taken from the queue.
export const unlock = (() => {
  const n = 4;
  const m = 6;
  const k = 2;
  const start = [0, 1];
  const need = [
    [0, 1],
    [1, 2],
    [3, 4],
    [2, 5],
  ];
  const inside = [
    [2, 4],
    [0, 3],
    [1, 2],
    [0, 1],
  ];
  const opens: number[][] = Array.from({ length: m }, () => []);
  need.forEach((ks, i) => ks.forEach((x) => opens[x].push(i)));

  // Keys and boxes in an order where no two arrows cross.
  const keyX: Record<number, number> = { 0: 50, 1: 134, 2: 218, 5: 302, 3: 386, 4: 470 };
  const boxX: Record<number, number> = { 0: 92, 1: 176, 3: 260, 2: 428 };
  const K = (x: number) => `k${x}`;
  const B = (i: number) => `b${i}`;
  const nodes = [
    ...Object.entries(boxX).map(([i, x]) => ({ id: B(Number(i)), x, y: 50, label: `盒${i}` })),
    ...Object.entries(keyX).map(([x, px]) => ({ id: K(Number(x)), x: px, y: 190, label: `鑰${x}` })),
  ];
  const edges = need.flatMap((ks, i) => ks.map((x) => ({ a: K(x), b: B(i), dir: true })));

  const missing = Array(n).fill(k);
  const have = Array(m).fill(false);
  const used: number[] = [];
  const opened: number[] = [];
  const q: number[] = [];
  for (const x of start) {
    have[x] = true;
    q.push(x);
  }
  const tag = () => Object.fromEntries(range(n).map((i) => [B(i), opened.includes(i) ? '打開' : `缺 ${missing[i]}`]));
  const picture = (cur?: number, touched: number[] = []): Pick<GraphFrame, 'mark' | 'edgeMark'> => {
    const mark: Record<string, Mark> = {};
    for (let x = 0; x < m; x++) if (have[x]) mark[K(x)] = used.includes(x) ? 'done' : 'sel';
    for (const i of touched) mark[B(i)] = 'sel';
    for (const i of opened) mark[B(i)] = 'done';
    const edgeMark: Record<string, Mark> = {};
    for (const x of used) for (const i of opens[x]) edgeMark[`${K(x)}-${B(i)}`] = x === cur ? 'cur' : 'dim';
    if (cur !== undefined) mark[K(cur)] = 'cur';
    return { mark, edgeMark };
  };
  const list = (xs: number[]) => (xs.length ? xs.join('、') : '空的');
  const frames: GraphFrame[] = [
    { ...picture(), tag: tag(), note: `箭頭是 opens：鑰匙指向需要它的寶盒。寶盒上面寫著 missing，還缺幾種鑰匙，一開始都是 k = ${k}。一開始有鑰匙 ${start.join('、')}，標記起來放進佇列。` },
  ];
  while (q.length) {
    const x = q.shift()!;
    used.push(x);
    const parts: string[] = [];
    for (const i of opens[x]) {
      missing[i]--;
      if (missing[i] > 0) {
        parts.push(`盒${i} 的 missing ${missing[i] + 1} → ${missing[i]}`);
        continue;
      }
      opened.push(i);
      const fresh = inside[i].filter((y) => !have[y]);
      const old = inside[i].filter((y) => have[y]);
      for (const y of fresh) {
        have[y] = true;
        q.push(y);
      }
      const got = !old.length ? '都沒拿過，放進佇列' : !fresh.length ? '都已經有了，不再放' : `${fresh.join('、')} 沒拿過，放進佇列，${old.join('、')} 已經有了，不再放`;
      parts.push(`盒${i} 的 missing 1 → 0，打開，裡面是鑰匙 ${inside[i].join('、')}，${got}`);
    }
    frames.push({ ...picture(x, opens[x]), tag: tag(), note: `取出鑰匙 ${x}，通知需要它的寶盒：${parts.join('；')}。佇列：${list(q)}。` });
  }
  const locked = range(n).filter((i) => !opened.includes(i));
  const never = range(m).filter((x) => !have[x]);
  const end = picture();
  for (const i of locked) end.mark![B(i)] = 'bad';
  for (const x of never) end.mark![K(x)] = 'bad';
  frames.push({
    ...end,
    tag: tag(),
    note: `佇列空了。${locked.map((i) => `盒${i} 還缺鑰匙 ${need[i].filter((y) => !have[y]).join('、')}。`).join('')}${never.length ? `鑰匙 ${never.join('、')} 不在任何打開的寶盒裡，永遠拿不到。` : ''}最多打開 ${opened.length} 個寶盒。`,
  });

  return { kind: 'graph', caption: '拿到新鑰匙時，去通知需要它的寶盒（範例二）', width: 520, height: 220, nodes, edges, frames } as GraphFig;
})();

function range(n: number) {
  return Array.from({ length: n }, (_, i) => i);
}
