// 圖解 for vector 與常用函式 (b/05-vector).
import { MAIN, c, row, trace } from '../../lib/figures.ts';
import type { Mark } from '../../lib/figures.ts';

export const pushBack = trace(
  'push_back：接在最後面，長度跟著變大',
  c`int n;
cin >> n;
vector<int> pos, neg;
for (int i = 0; i < n; i++) {
    int x;
    cin >> x;
    if (x > 0) pos.push_back(x);
    else if (x < 0) neg.push_back(x);
}
cout << pos.size() << " " << neg.size() << "\n";`,
  (t) => {
    const xs = [5, -2, 8, 0, -7, 3];
    const n = xs.length;
    const pos: number[] = [];
    const neg: number[] = [];
    t.step(2, { n }, `讀進 n = ${n}。`);
    t.step(3, { n, pos, neg }, 'pos 和 neg 一開始都是空的，長度是 0。');
    xs.forEach((x, i) => {
      t.step(6, { n, pos, neg, i, x }, `讀進 x = ${x}。`);
      if (x > 0) {
        pos.push(x);
        t.step(7, { n, pos, neg, i, x }, `${x} 是正數，pos.push_back(${x})：接在 pos 的最後面，pos 的長度變成 ${pos.length}。`);
      } else if (x < 0) {
        neg.push(x);
        t.step(8, { n, pos, neg, i, x }, `${x} 是負數，接在 neg 的最後面，neg 的長度變成 ${neg.length}。`);
      } else {
        t.step(8, { n, pos, neg, i, x }, '0 不是正數也不是負數，兩個 vector 都不變。');
      }
    });
    t.print(pos.length, ' ', neg.length, '\n');
    t.step(10, { n, pos, neg }, `讀完了才知道正數有 ${pos.length} 個、負數有 ${neg.length} 個。這種事先不知道要放幾個的情況，用 vector 最方便。`);
  },
  { stdin: '6\n5 -2 8 0 -7 3\n', verify: { program: MAIN } },
);

// begin() is the first element, end() is one past the last.
const all = (n: number, m: Mark) => Object.fromEntries(Array.from({ length: n }, (_, i) => [i, m]));
export const range = row('範圍包含左端、不包含右端', [
  { a: [4, 9, 2, 9, 5, 1, null], mark: { 6: 'dim' }, ptr: { 'begin()': 0, 'end()': 6 }, note: 'v.begin() 是第一個元素，v.end() 是最後一個的「下一個」，那一格其實不存在。begin() 到 end() 剛好是全部 6 個。' },
  { a: [1, 5, 9, 2, 9, 4, null], mark: { ...all(6, 'done'), 6: 'dim' }, ptr: { 'begin()': 0, 'end()': 6 }, note: 'reverse(v.begin(), v.end())：整個倒過來。' },
  { a: [1, 5, 9, 2, 9, 4, null], mark: { 1: 'cur', 2: 'cur', 3: 'cur', 6: 'dim' }, ptr: { 'begin()+1': 1, 'begin()+4': 4 }, note: 'reverse(v.begin() + 1, v.begin() + 4)：從 v[1] 開始，到 v[4] 之前停下。要處理的只有 v[1]、v[2]、v[3]。' },
  { a: [1, 2, 9, 5, 9, 4, null], mark: { 1: 'done', 2: 'done', 3: 'done', 6: 'dim' }, ptr: { 'begin()+1': 1, 'begin()+4': 4 }, note: '5 9 2 倒過來變成 2 9 5，v[4] 的 9 沒有動。' },
]);

export const doubled = row('先開好大小，又 push_back', [
  { a: [0, 0, 0], mark: all(3, 'cur'), note: 'vector<int> v(3); 已經放好 3 個 0，長度是 3。' },
  { a: [0, 0, 0, 7], mark: { 3: 'cur' }, note: 'push_back(7) 把 7 接在最後面，變成第 4 個，而不是放進 v[0]。' },
  { a: [0, 0, 0, 7, 8], mark: { 4: 'cur' }, note: 'push_back(8)，長度變成 5。' },
  { a: [0, 0, 0, 7, 8, 9], mark: { 0: 'bad', 1: 'bad', 2: 'bad', 5: 'cur' }, note: 'push_back(9)。長度變成 6，前面多了 3 個 0。開好大小就用 cin >> v[i]，從空的開始才用 push_back，兩種選一種。' },
]);
