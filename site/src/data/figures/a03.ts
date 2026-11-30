// 圖解 for 條件判斷 (a/03-if).
import { MAIN, c, trace } from '../../lib/figures.ts';

export const elseIf = trace(
  'else if 由上往下檢查（輸入 20）',
  c`int t;
cin >> t;
if (t >= 28) {
    cout << "熱" << "\n";
} else if (t >= 18) {
    cout << "舒服" << "\n";
} else {
    cout << "冷" << "\n";
}`,
  (tr) => {
    tr.step(1, { t: undefined }, '宣告整數變數 t，還沒有放值。');
    tr.step(2, { t: 20 }, '從輸入讀進 20，放進 t。');
    tr.step(3, { t: 20 }, '檢查 t >= 28：20 >= 28 不成立，跳過這一對大括號。');
    tr.step(5, { t: 20 }, '接著檢查 t >= 18：20 >= 18 成立，進入這一對大括號。');
    tr.print('舒服\n');
    tr.step(6, { t: 20 }, '印出「舒服」。');
    tr.step(7, { t: 20 }, '已經有一個條件成立了，後面的 else 整個跳過，判斷到這裡結束。');
  },
  { stdin: '20\n', verify: { program: MAIN } },
);

export const twoIfs = trace(
  '兩個 if 和 else if 的差別（n = 6）',
  c`if (n % 2 == 0) cout << "A: 2 的倍數" << "\n";
if (n % 3 == 0) cout << "A: 3 的倍數" << "\n";

if (n % 2 == 0) cout << "B: 2 的倍數" << "\n";
else if (n % 3 == 0) cout << "B: 3 的倍數" << "\n";`,
  (t) => {
    const n = 6;
    t.print('A: 2 的倍數\n');
    t.step(1, { n }, '6 % 2 是 0，條件成立，印出一行。');
    t.print('A: 3 的倍數\n');
    t.step(2, { n }, '這是另一個獨立的 if，照樣要檢查：6 % 3 也是 0，再印一行。');
    t.print('B: 2 的倍數\n');
    t.step(4, { n }, '寫法二：6 % 2 是 0，成立，印出一行。');
    t.step(5, { n }, 'else if 只在前面不成立時才檢查。前面已經成立了，這一行直接跳過，所以 B 只印了一行。');
  },
  { verify: { program: '#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n = 6;\n{{code}}\n    return 0;\n}\n' } },
);
