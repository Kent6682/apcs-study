// 圖解 for the editorial of 魔王迷宮 (2021-09-2).
import { grid } from '../../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../../lib/figures.ts';

// A made-up board of 1 row and 6 cells with three bosses, so that two bosses
// step on the same bomb in one round, and that bomb was put down in the same
// round by a boss further on. One frame per part of a round. The one row of
// the board is drawn as two: bombs on top, bosses below.
export const rounds = (() => {
  const n = 1;
  const m = 6;
  const boss = [
    { name: 'A', r: 0, c: 0, s: 0, t: 2 },
    { name: 'B', r: 0, c: 4, s: 0, t: -2 },
    { name: 'C', r: 0, c: 2, s: 0, t: 3 },
  ];
  const k = boss.length;
  const alive = boss.map(() => true);
  let left = k;
  const bomb = Array(m).fill(false);
  const num = (x: number) => (x < 0 ? `−${-x}` : `${x}`);
  const at = (b: { r: number; c: number }) => `(${num(b.r)}, ${num(b.c)})`;
  const picture = (): Cell[][] => [
    bomb.map((x) => (x ? '●' : null)),
    bomb.map((_, c) => boss.filter((b, i) => alive[i] && b.c === c).map((b) => b.name).join('') || null),
  ];
  const frames: GridFrame[] = [
    {
      g: picture(),
      note: `自己編的例子：${n} 列 ${m} 格的棋盤，${boss.map((b) => `${b.name} 在 ${at(b)}、每回合移動 (${num(b.s)}, ${num(b.t)})`).join('；')}。上面一排畫炸彈，下面一排畫魔王。`,
    },
  ];
  for (let round = 1; left > 0; round++) {
    // 1. Every boss puts down a bomb.
    const put: Record<string, Mark> = {};
    const names: string[] = [];
    for (let i = 0; i < k; i++)
      if (alive[i]) {
        bomb[boss[i].c] = true;
        put[`0,${boss[i].c}`] = 'cur';
        names.push(`${boss[i].name} 在 ${at(boss[i])}`);
      }
    frames.push({ g: picture(), mark: put, note: `第 ${round} 回合，步驟一：${names.join('、')} 放炸彈。` });

    // 2. Every boss moves; the ones off the board are gone.
    const moved: Record<string, Mark> = {};
    const went: string[] = [];
    for (let i = 0; i < k; i++)
      if (alive[i]) {
        const b = boss[i];
        b.r += b.s;
        b.c += b.t;
        if (b.r < 0 || b.r >= n || b.c < 0 || b.c >= m) {
          alive[i] = false;
          left--;
          went.push(`${b.name} 走到 ${at(b)}，超出棋盤，直接消失`);
        } else {
          moved[`1,${b.c}`] = 'cur';
          went.push(`${b.name} 走到 ${at(b)}`);
        }
      }
    let note = `步驟二：移動。${went.join('，')}。`;
    if (round === 1) {
      const c = boss[2].c - boss[2].t;
      note += `(0, ${c}) 的炸彈是 ${boss[2].name} 在步驟一才放的：要是 A 放完炸彈就馬上移動，那時還沒有這顆炸彈。`;
    }
    if (left === 0) {
      const cells = bomb.map((x, c) => (x ? c : -1)).filter((c) => c >= 0);
      for (const c of cells) moved[`0,${c}`] = 'done';
      note += `棋盤上沒有魔王了，結束。有炸彈的是 ${cells.map((c) => `(0, ${c})`).join('、')}，答案是 ${cells.length}。`;
      frames.push({ g: picture(), mark: moved, note });
      break;
    }
    frames.push({ g: picture(), mark: moved, note });

    // 3. Find every boss on a bomb first, then take them and the bombs away.
    const blown: number[] = [];
    for (let i = 0; i < k; i++) if (alive[i] && bomb[boss[i].c]) blown.push(i);
    const hit: Record<string, Mark> = {};
    for (const i of blown) hit[`0,${boss[i].c}`] = hit[`1,${boss[i].c}`] = 'bad';
    const safe = boss.filter((_, i) => alive[i] && !blown.includes(i)).map((b) => b.name);
    const g = picture();
    let boom = `步驟三：`;
    if (blown.length) {
      const where = [...new Set(blown.map((i) => at(boss[i])))].join('、');
      boom += `${blown.map((i) => boss[i].name).join('、')} 都踩到 ${where} 的炸彈。先把踩到的魔王全部找出來，再一起清掉炸彈；如果找到 ${boss[blown[0]].name} 就馬上清掉，${blown.length > 1 ? `${boss[blown[1]].name} 就看不到炸彈了。` : ''}`;
    }
    if (safe.length) boom += `${safe.join('、')} 腳下沒有炸彈，留下來。`;
    for (const i of blown) {
      alive[i] = false;
      left--;
      bomb[boss[i].c] = false;
    }
    frames.push({ g, mark: hit, note: boom });
  }
  return grid('自己編的例子：每回合先全部放炸彈，再全部移動，最後才引爆', frames, { rowNames: ['炸彈', '魔王'] });
})();
