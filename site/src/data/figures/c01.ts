// 圖解 for 函式 (c/01-functions).
import { c, grid, trace } from '../../lib/figures.ts';

const PROGRAM = '#include <bits/stdc++.h>\nusing namespace std;\n{{code}}\n';

export const callFlow = trace(
  '呼叫函式：跳過去算，算完帶著答案回來',
  c`int square(int x) {
    return x * x;
}

int main() {
    int a = 3;
    int b = square(a + 1);
    cout << b << "\n";
}`,
  (t) => {
    const S = '呼叫堆疊';
    t.step(6, { [S]: 'main', 'a（main）': 3 }, '程式從 main 開始：a = 3。');
    t.step(7, { [S]: 'main', 'a（main）': 3 }, '要算 square(a + 1)：先把參數算出來，a + 1 是 4。');
    t.step(1, { [S]: 'main → square', 'a（main）': 3, 'x（square）': 4 }, '呼叫 square：參數 x 拿到 4 的複製品。main 停在第 7 行，等 square 回來。');
    t.step(2, { [S]: 'main → square', 'a（main）': 3, 'x（square）': 4 }, 'return x * x：算出 16 帶回去。return 會立刻結束 square。');
    t.step(7, { [S]: 'main', 'a（main）': 3, 'x（square）': undefined, 'b（main）': 16 }, '回到 main 的第 7 行，把帶回來的 16 放進 b。square 結束了，它的 x 也跟著消失。');
    t.print(16, '\n');
    t.step(8, { [S]: 'main', 'a（main）': 3, 'b（main）': 16 }, '印出 16。');
  },
  { verify: { program: PROGRAM } },
);

export const swapCopy = trace(
  '傳值：函式拿到的是複製品',
  c`void mySwap(int a, int b) {
    int t = a;
    a = b;
    b = t;
}

int main() {
    int x = 1, y = 2;
    mySwap(x, y);
    cout << x << " " << y << "\n";
}`,
  (t) => {
    const X = 'x（main）';
    const Y = 'y（main）';
    const A = 'a（mySwap）';
    const B = 'b（mySwap）';
    const T = 't（mySwap）';
    t.step(8, { [X]: 1, [Y]: 2 }, 'x = 1、y = 2。');
    t.step(1, { [X]: 1, [Y]: 2, [A]: 1, [B]: 2 }, '呼叫 mySwap(x, y)：a、b 是另外做出來的兩個盒子，放進 x、y 的複製品。');
    t.step(2, { [X]: 1, [Y]: 2, [A]: 1, [B]: 2, [T]: 1 }, 't = a，先把 1 存起來。');
    t.step(3, { [X]: 1, [Y]: 2, [A]: 2, [B]: 2, [T]: 1 }, 'a = b。');
    t.step(4, { [X]: 1, [Y]: 2, [A]: 2, [B]: 1, [T]: 1 }, 'b = t。a、b 交換好了，可是改的只是複製品。');
    t.step(5, { [X]: 1, [Y]: 2, [A]: undefined, [B]: undefined, [T]: undefined }, 'mySwap 結束，a、b、t 全部消失。x、y 從頭到尾都沒有被動過。');
    t.print('1 2\n');
    t.step(10, { [X]: 1, [Y]: 2 }, '印出 1 2，沒有交換。參數改成 int& a、int& b，a、b 就是 x、y 本人，才會真的交換。');
  },
  { verify: { program: PROGRAM } },
);

const rows = [
  [12, 18, 12],
  [18, 12, 6],
  [12, 6, 0],
  [6, 0, null],
];
export const gcd = grid(
  '輾轉相除法：gcd(12, 18)',
  [
    { g: rows.slice(0, 1), mark: { '0,2': 'cur' }, note: '第 1 輪：a = 12、b = 18，a % b = 12。下一輪的 a 換成原本的 b，b 換成這個餘數。' },
    { g: rows.slice(0, 2), mark: { '1,1': 'sel', '1,2': 'cur' }, note: '第 2 輪：a = 18、b = 12（上一輪的餘數），a % b = 6。' },
    { g: rows.slice(0, 3), mark: { '2,1': 'sel', '2,2': 'cur' }, note: '第 3 輪：a = 12、b = 6，a % b = 0。' },
    { g: rows, mark: { '3,1': 'sel', '3,0': 'done' }, note: 'b 變成 0，迴圈結束，最大公因數就是 a = 6。' },
  ],
  { rowNames: ['第 1 輪', '第 2 輪', '第 3 輪', '結束'], colNames: ['a', 'b', 'a % b'], width: 3.2 },
);
