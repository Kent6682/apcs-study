// 圖解 for 整數運算的陷阱 (a/06-integer-traps).
import { grid, marks, range } from '../../lib/figures.ts';
import type { BarsFig, Cell } from '../../lib/figures.ts';

// Seats in rows of 5; '+' marks the b − 1 people added only for the calculation.
function seats(people: number, extra: number): Cell[][] {
  const all: Cell[] = [...range(1, people), ...Array(extra).fill('+')];
  const rows: Cell[][] = [];
  for (let i = 0; i < all.length; i += 5) rows.push(all.slice(i, i + 5));
  return rows;
}
const s23 = seats(23, 0);
const s23plus = seats(23, 4);
const s25plus = seats(25, 4);
const fill = (g: Cell[][]) => (v: Cell, r: number) => (v === '+' ? 'dim' : g[r].filter((x) => x !== '+').length < 5 ? 'cur' : 'sel');

export const ceil = grid(
  '無條件進位：(a + b − 1) / b',
  [
    {
      g: s23.map((r) => (r.length < 5 ? [...r, ...Array(5 - r.length).fill(null)] : r)),
      mark: marks(s23, fill(s23)),
      note: '23 個人，每台車坐 5 個：坐滿 4 台，還剩 3 個人，所以要 5 台。可是 23 / 5 只算出坐滿的 4 台。',
    },
    {
      g: s23plus,
      mark: marks(s23plus, (v) => (v === '+' ? 'dim' : 'sel')),
      note: '先加上 b − 1 = 4 個假想的人：沒坐滿的那台被補滿了，多出來的 2 個湊不滿新的一台。(23 + 4) / 5 = 27 / 5 = 5，剛好是要的台數。',
    },
    {
      g: s25plus,
      mark: marks(s25plus, (v) => (v === '+' ? 'dim' : 'sel')),
      note: '如果剛好坐滿（25 個人），加上的 4 個人湊不滿新的一台，(25 + 4) / 5 還是 5，不會多算。',
    },
  ],
  { rowNames: range(1, 6).map((i) => `第 ${i} 台`), colNames: Array(5).fill(''), width: 2.3 },
);

// Taking the digits of 9075 off one by one.
const digitFrames = (() => {
  const ds = [9, 0, 7, 5];
  const frames = [
    {
      g: [ds as Cell[], [] as Cell[]],
      note: 'n = 9075，reversed = 0。每一輪用 n % 10 拿出個位數，再用 n /= 10 把它去掉。',
    },
  ];
  let n = 9075;
  let rev = 0;
  const got: Cell[] = [];
  for (let k = 0; k < 4; k++) {
    const d = n % 10;
    rev = rev * 10 + d;
    got.push(d);
    const before = n;
    n = Math.floor(n / 10);
    frames.push({
      g: [ds as Cell[], [...got]],
      note: `${before} % 10 = ${d}，把 ${d} 接到 reversed 後面：reversed 變成 ${rev}。${before} / 10 = ${n}，${n > 0 ? `n 剩下 ${n}。` : 'n 變成 0，迴圈結束：一共拿了 4 位，倒過來是 5709。'}`,
    });
  }
  return frames.map((f, i) => ({
    ...f,
    mark: {
      ...marks([ds as Cell[]], (_, _r, c) => (c >= 4 - i ? 'dim' : undefined)),
      ...(i > 0 ? { [`0,${4 - i}`]: 'cur' as const, [`1,${i - 1}`]: 'cur' as const } : {}),
    },
  }));
})();
export const digits = grid('一位一位拿出 9075 的數字', digitFrames, { rowNames: ['n', 'reversed'], colNames: Array(4).fill('') });

export const overflow: BarsFig = {
  kind: 'bars',
  caption: 'a × a 放得進 int 嗎？（a = 100000）',
  items: [
    { label: 'int 的上限', value: 2147483647, text: '2147483647' },
    { label: 'a × a', value: 1e10, text: '10000000000', mark: 'bad' },
  ],
  note: 'a × a 是 int 上限的 4 倍多。兩邊都是 int 時就用 int 來乘，乘的當下就溢位了，之後放進 long long 也救不回來。',
};
