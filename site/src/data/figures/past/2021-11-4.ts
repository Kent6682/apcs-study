// 圖解 for the editorial of 真假子圖 (2021-11-4).
import type { GEdge, GraphFig, GraphFrame, Mark } from '../../../lib/figures.ts';

// Sample 2. The list is coloured once: every person gets a block (甲, 乙, …) and
// a side 0 / 1 inside it. Then each investigator is checked on its own: pairs in
// one block are judged by side, pairs across blocks say whether the two blocks
// flip the same way, and the blocks are coloured again in a small graph.
export const blocks = (() => {
  const n = 6;
  const list: [number, number][] = [
    [0, 1],
    [1, 2],
    [4, 5],
  ];
  const reports: [number, number][][] = [
    [
      [2, 3],
      [0, 3],
    ],
    [
      [3, 4],
      [3, 5],
    ],
    [
      [0, 2],
      [1, 4],
    ],
  ];
  const pos: Record<number, [number, number]> = { 0: [45, 130], 1: [160, 60], 2: [250, 130], 3: [160, 180], 4: [400, 120], 5: [485, 155] };
  const names = ['甲', '乙', '丙', '丁', '戊', '己'];

  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [x, y] of list) {
    adj[x].push(y);
    adj[y].push(x);
  }
  const listEdges: GEdge[] = list.map(([x, y]) => ({ a: String(x), b: String(y) }));
  const block: number[] = Array(n).fill(-1);
  const side: number[] = Array(n).fill(0);
  const label = (v: number, flip = 0) => (flip ? `${names[block[v]]} ${side[v]}→${side[v] ^ 1}` : `${names[block[v]]} ${side[v]}`);
  const tags = (flip: Record<number, number> = {}) => Object.fromEntries([...Array(n).keys()].filter((v) => block[v] >= 0).map((v) => [String(v), label(v, flip[block[v]] ?? 0)]));
  const frames: GraphFrame[] = [{ note: `每個人是一個點，名單上的一對是一條邊：${list.map(([x, y]) => `${x}–${y}`).join('、')}。邊的兩端要不同組。` }];

  // Colour the list, one block per BFS.
  let blocksMade = 0;
  for (let s = 0; s < n; s++) {
    if (block[s] >= 0) continue;
    const b = blocksMade++;
    const q = [s];
    block[s] = b;
    const seen = [s];
    while (q.length) {
      const u = q.shift()!;
      for (const v of adj[u]) {
        if (block[v] >= 0) continue;
        block[v] = b;
        side[v] = side[u] ^ 1;
        q.push(v);
        seen.push(v);
      }
    }
    const mark: Record<string, Mark> = Object.fromEntries(seen.map((v) => [String(v), 'cur' as Mark]));
    const edgeMark: Record<string, Mark> = Object.fromEntries(list.filter(([x]) => block[x] === b).map(([x, y]) => [`${x}-${y}`, 'cur' as Mark]));
    const note =
      seen.length === 1
        ? `${s} 沒有連到任何人，自己是一塊，叫${names[b]}，塗 0。`
        : `從 ${s} 開始 BFS 塗色：${seen.map((v) => `${v} 塗 ${side[v]}`).join('、')}。這些人連成一塊，叫${names[b]}。`;
    frames.push({ mark, edgeMark, tag: tags(), note: b === 0 ? `${note}點上面寫著他在哪一塊、side 是多少。` : note });
  }
  frames[frames.length - 1].note += '名單塗完了：同一塊裡 side 相同就一定同組；不同塊之間還不知道，每一塊都可以整塊對調。';

  // Each investigator with the list.
  const wrong: number[] = [];
  reports.forEach((pairs, r) => {
    const say: string[] = [];
    const edgeMark: Record<string, Mark> = {};
    const mark: Record<string, Mark> = {};
    let bad = false;
    // The small graph: blocks, and edges that say "differ" (1) or "same" (0).
    const small: Record<number, { to: number; d: number; pair: string; key: string }[]> = {};
    const order: number[] = [];
    for (const [x, y] of pairs) {
      const key = `${x}-${y}`;
      const pair = `${x}–${y}`;
      const head = `${pair}（${label(x)}、${label(y)}）`;
      mark[String(x)] = mark[String(y)] = 'sel';
      edgeMark[key] = 'done';
      if (block[x] === block[y]) {
        if (side[x] === side[y]) {
          bad = true;
          edgeMark[key] = 'bad';
          mark[String(x)] = mark[String(y)] = 'bad';
          say.push(`${head}同一塊又同 side，名單已經確定兩人同組，矛盾`);
        } else say.push(`${head}同一塊、side 不同，本來就不同組`);
        continue;
      }
      const d = side[x] === side[y] ? 1 : 0;
      const [bx, by] = [block[x], block[y]];
      for (const b of [bx, by]) if (!order.includes(b)) order.push(b);
      (small[bx] ??= []).push({ to: by, d, pair, key });
      (small[by] ??= []).push({ to: bx, d, pair, key });
      say.push(`${head}side ${d ? '一樣' : '不同'}，${names[bx]}、${names[by]}要${d ? '一塊對調、一塊不對調' : '一起對調或一起不對調'}`);
    }
    // Colour the small graph: flip 0 = keep, 1 = swap the whole block.
    const flip: Record<number, number> = {};
    const setBy: Record<number, string> = {};
    let clash = '';
    for (const s of order) {
      if (s in flip) continue;
      flip[s] = 0;
      const q = [s];
      while (q.length) {
        const u = q.shift()!;
        for (const e of small[u]) {
          const want = flip[u] ^ e.d;
          if (!(e.to in flip)) {
            flip[e.to] = want;
            setBy[e.to] = e.pair;
            q.push(e.to);
          } else if (flip[e.to] !== want && !clash) {
            clash = `${names[u]}${flip[u] ? '對調' : '不對調'}，照 ${setBy[e.to]} ${names[e.to]}要${flip[e.to] ? '對調' : '不對調'}，照 ${e.pair} 又要${want ? '對調' : '不對調'}，矛盾`;
            edgeMark[e.key] = 'bad';
            for (const v of e.key.split('-')) mark[v] = 'bad';
          }
        }
      }
    }
    if (clash) bad = true;
    if (bad) wrong.push(r + 1);
    const members = (b: number) => [...Array(n).keys()].filter((v) => block[v] === b);
    const how = (b: number) => (flip[b] ? `${names[b]}對調（${members(b).map((v) => `${v} 變成 ${side[v] ^ 1}`).join('、')}）` : `${names[b]}不對調`);
    const plan = order.length && !bad ? `跨塊的對在小圖上塗色：${order.map(how).join('、')}，都能滿足。` : '';
    const verdict = bad ? `第 ${r + 1} 位的回報有矛盾。` : `第 ${r + 1} 位沒有矛盾。`;
    frames.push({
      edges: [...listEdges, ...pairs.map(([x, y]) => ({ a: String(x), b: String(y) }))],
      mark,
      edgeMark,
      tag: tags(flip),
      note: `第 ${r + 1} 位調查員：${say.join('；')}。${clash ? `小圖塗色：${clash}。` : plan}${verdict}`,
    });
  });
  frames[frames.length - 1].note += `有矛盾的是第 ${wrong.join('、')} 位，依序輸出。`;

  return {
    kind: 'graph',
    caption: '名單先塗一次色，每位調查員再看塊和 side（範例二）',
    width: 520,
    height: 210,
    nodes: Object.entries(pos).map(([id, [x, y]]) => ({ id, x, y })),
    edges: listEdges,
    frames,
  } as GraphFig;
})();
