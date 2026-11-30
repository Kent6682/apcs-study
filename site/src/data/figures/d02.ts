// 圖解 for 貪心 (d/02-greedy).
import { GAP, grid, range } from '../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../lib/figures.ts';

// Activities sorted by end time, drawn as bars on a time line; pick the earliest end each time.
export const activities = (() => {
  const acts: [number, number][] = [
    [1, 4],
    [3, 5],
    [0, 6],
    [5, 7],
    [3, 9],
    [5, 9],
    [6, 10],
    [8, 11],
    [8, 12],
    [2, 14],
    [12, 16],
  ];
  const T = 16;
  const g: Cell[][] = acts.map(([s, e]) => range(0, T).map((t) => (t >= s && t < e ? null : GAP)));
  const state: Mark[] = acts.map(() => 'dim');
  const seen = new Set<number>();
  const paint = (current?: number): Record<string, Mark> => {
    const m: Record<string, Mark> = {};
    acts.forEach(([s, e], i) => {
      if (!seen.has(i) && i !== current) return;
      const mk = i === current ? (state[i] === 'done' ? 'cur' : 'bad') : state[i];
      for (let t = s; t < e; t++) m[`${i},${t}`] = mk;
    });
    return m;
  };
  const frames: GridFrame[] = [{ g, note: '活動已經照結束時間由早到晚排好，每一列是一個活動佔用的時間。' }];
  let last = 0;
  let count = 0;
  acts.forEach(([s, e], i) => {
    let note: string;
    if (s >= last) {
      state[i] = 'done';
      count++;
      note = `[${s}, ${e})：開始時間 ${s} 不早於上一個選的結束時間 ${last}，不衝突，選它。下一個要在 ${e} 以後開始。`;
      last = e;
    } else {
      state[i] = 'dim';
      note = `[${s}, ${e})：開始時間 ${s} 早於 ${last}，和已經選的衝突，跳過。`;
    }
    frames.push({ g, mark: paint(i), note });
    seen.add(i);
  });
  frames[frames.length - 1].note += `一共選了 ${count} 個活動。`;
  return grid('活動安排：每次選最早結束、又不衝突的', frames, { rowNames: acts.map(([s, e]) => `${s}–${e}`), colNames: range(0, T).map(String), width: 1.7 });
})();

export const waiting = grid(
  '排隊：辦得快的先辦',
  [
    {
      g: [
        [5, 1, 3, 2],
        [0, 5, 6, 9],
      ],
      note: '照原本的順序：每個人等待的時間，是前面所有人辦事時間的總和。等待時間加起來是 0 + 5 + 6 + 9 = 20。',
    },
    {
      g: [
        [1, 2, 3, 5],
        [0, 1, 3, 6],
      ],
      mark: { '1,0': 'done', '1,1': 'done', '1,2': 'done', '1,3': 'done' },
      note: '辦事時間由小到大排：排在前面的時間會被後面每個人重複等到，所以放小的。等待時間加起來是 0 + 1 + 3 + 6 = 10，最少。',
    },
  ],
  { rowNames: ['辦事時間', '等待時間'], colNames: ['第 1 位', '第 2 位', '第 3 位', '第 4 位'], width: 3.4 },
);

export const coins = grid(
  '硬幣 1、3、4 元時，貪心湊 6 元會出錯',
  [
    {
      g: [
        [4, 1, 1],
        [3, 3, GAP],
      ],
      mark: { '0,0': 'bad', '0,1': 'bad', '0,2': 'bad', '1,0': 'done', '1,1': 'done' },
      note: '貪心每次拿最大、還拿得起的：先拿 4，剩下 2 只能拿兩個 1，一共 3 枚。可是兩個 3 元只要 2 枚。眼前最好的選擇，不一定是整體最好的。',
    },
  ],
  { rowNames: ['貪心', '最少'], colNames: ['第 1 枚', '第 2 枚', '第 3 枚'], width: 3.4 },
);
