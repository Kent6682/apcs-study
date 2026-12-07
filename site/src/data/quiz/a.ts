// 小測驗 for the A-level lessons.
import { MAIN, c } from '../../lib/quiz.ts';
import type { QuizQuestion } from '../../lib/quiz.ts';

const head = '#include <bits/stdc++.h>\nusing namespace std;\n';

export const QUIZ_A: QuizQuestion[] = [
  // ---------- a/01-hello ----------
  {
    id: 'q-a01-1',
    lesson: 'a/01-hello',
    prompt: '下面的程式會印出什麼？',
    code: c`cout << "1 + 1 = " << 1 + 1 << "\n";`,
    options: ['1 + 1 = 1 + 1', '1 + 1 = 2', '2 = 2', '1 + 1 = 11'],
    answer: 1,
    explain: '雙引號裡的 1 + 1 = 是文字，原封不動印出來；後面沒有雙引號的 1 + 1 會先算出 2 再印。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-a01-2',
    lesson: 'a/01-hello',
    prompt: '下面的程式印出來的結果是什麼樣子？',
    code: c`cout << "A" << "B" << "\n";
cout << "C";
cout << "D" << "\n";`,
    options: ['A、B、C、D 各一行', 'ABCD 全部在同一行', 'AB 一行、CD 一行', 'AB 一行、C 一行、D 一行'],
    answer: 2,
    explain: '只有 "\\n" 會換行。印完 AB 換行；C 後面沒有換行，所以 D 直接接在 C 後面，最後才換行。',
    verify: {
      mode: 'output',
      program: `${head}int main() {
    const char *opt[{{count}}] = {{options}};
    stringstream ss;
    auto old = cout.rdbuf(ss.rdbuf());
{{code}}
    cout.rdbuf(old);
    if (ss.str() == "AB\\nCD\\n") cout << opt[2] << "\\n";
}
`,
    },
  },
  {
    id: 'q-a01-3',
    lesson: 'a/01-hello',
    prompt: '下列哪一行可以印出 Hi 並換行？',
    options: ['cout >> "Hi" >> "\\n";', 'cout << "Hi" << "\\n"', 'cout << "Hi" << "\\n";', "cout << 'Hi' << \"\\n\";"],
    codeOptions: true,
    answer: 2,
    explain: "cout 要配 <<，指令最後要有分號。'Hi' 用的是單引號，單引號只能放一個字元，印出來會是一個奇怪的數字；文字要用雙引號。",
    verify: { mode: 'fill', expect: 'Hi', program: `${head}int main() {\n    ____\n}\n` },
  },

  // ---------- a/02-variables ----------
  {
    id: 'q-a02-1',
    lesson: 'a/02-variables',
    prompt: '下面的程式會印出什麼？',
    code: c`int a = 5;
a = a + 3;
a = a * 2;
cout << a << "\n";`,
    options: ['10', '13', '8', '16'],
    answer: 3,
    explain: '= 是把右邊算出來的值放進左邊。a 先變成 5 + 3 = 8，再變成 8 × 2 = 16。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-a02-2',
    lesson: 'a/02-variables',
    prompt: '下面的程式會印出什麼？',
    code: c`cout << 17 / 5 << " " << 17 % 5 << "\n";`,
    options: ['3 2', '3.4 2', '3 3', '2 3'],
    answer: 0,
    explain: '整數除以整數還是整數，17 / 5 是 3，小數丟掉。17 % 5 是餘數 2。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-a02-3',
    lesson: 'a/02-variables',
    prompt: '輸入是「3 4」，要把兩個數分別讀進 a 和 b。哪一行寫法正確？',
    options: ['cin << a << b;', 'cin >> a >> b;', 'cin >> a, b;', 'cin >> a + b;'],
    codeOptions: true,
    answer: 1,
    explain: 'cin 配 >>，可以想成「把資料送進變數」，一個接一個讀。cin >> a, b; 雖然能編譯，但只讀了 a。',
    verify: { mode: 'fill', expect: '3 4', stdin: '3 4\n', program: `${head}int main() {\n    int a = 0, b = 0;\n    ____\n    cout << a << " " << b << "\\n";\n}\n` },
  },

  // ---------- a/03-if ----------
  {
    id: 'q-a03-1',
    lesson: 'a/03-if',
    prompt: '下面的程式會印出什麼？',
    code: c`int s = 85;
if (s >= 90) cout << "A";
else if (s >= 80) cout << "B";
else if (s >= 70) cout << "C";
else cout << "D";`,
    options: ['BC', 'B', 'A', 'BCD'],
    answer: 1,
    explain: 'else if 由上往下檢查，遇到第一個成立的（s >= 80）就執行它，後面全部跳過。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-a03-2',
    lesson: 'a/03-if',
    prompt: '下面的程式會印出什麼？',
    code: c`int n = 12;
if (n % 3 == 0) cout << "X";
if (n % 4 == 0) cout << "Y";
else cout << "Z";`,
    options: ['X', 'XZ', 'XYZ', 'XY'],
    answer: 3,
    explain: '兩個 if 是獨立的，都會檢查：12 是 3 的倍數，印 X；12 也是 4 的倍數，印 Y。else 只跟著第二個 if，所以不印 Z。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-a03-3',
    lesson: 'a/03-if',
    prompt: 'x 介於 10 到 20 之間（包含 10 和 20）時要印出 in。空格應該填什麼？',
    code: c`if (____) cout << "in";`,
    options: ['10 <= x <= 20', 'x >= 10 || x <= 20', 'x >= 10 && x <= 20', 'x > 10 && x < 20'],
    codeOptions: true,
    answer: 2,
    explain: '兩個條件都要成立，用 &&。10 <= x <= 20 可以編譯，但會先算 10 <= x 得到 0 或 1，再和 20 比，永遠成立。',
    verify: { mode: 'fill', expect: 'out in in in out', program: `${head}int main() {\n    for (int x : {5, 10, 15, 20, 25}) {\n        if (____) cout << "in ";\n        else cout << "out ";\n    }\n}\n` },
  },

  // ---------- a/04-loops ----------
  {
    id: 'q-a04-1',
    lesson: 'a/04-loops',
    prompt: '下面的程式會印出什麼？',
    code: c`int s = 0;
for (int i = 1; i <= 5; i += 2) s += i;
cout << s << "\n";`,
    options: ['15', '9', '6', '5'],
    answer: 1,
    explain: 'i 每次加 2，依序是 1、3、5，到 7 時 7 <= 5 不成立。所以 s = 1 + 3 + 5 = 9。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-a04-2',
    lesson: 'a/04-loops',
    prompt: '下面的程式會印出什麼？',
    code: c`int n = 10, c = 0;
while (n > 1) {
    n /= 2;
    c++;
}
cout << c << "\n";`,
    options: ['4', '5', '3', '10'],
    answer: 2,
    explain: 'n 依序變成 5、2、1，每變一次 c 加 1。n 是 1 時 n > 1 不成立，迴圈結束，c 是 3。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-a04-3',
    lesson: 'a/04-loops',
    prompt: '下面的程式會印出什麼？',
    code: c`for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) continue;
    if (i > 6) break;
    cout << i << " ";
}`,
    options: ['1 3 5', '1 3 5 7', '2 4 6', '1 2 3 4 5 6'],
    answer: 0,
    explain: '偶數被 continue 跳過。奇數 1、3、5 印出來；到 7 時 7 > 6，break 結束整個迴圈，所以 7 和 9 都沒印。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- a/05-nested-loops ----------
  {
    id: 'q-a05-1',
    lesson: 'a/05-nested-loops',
    prompt: '下面的程式會印出什麼？',
    code: c`int c = 0;
for (int i = 0; i < 4; i++)
    for (int j = 0; j < 3; j++)
        c++;
cout << c << "\n";`,
    options: ['7', '16', '12', '9'],
    answer: 2,
    explain: '外層跑 4 輪，每一輪內層都從頭跑 3 次，一共 4 × 3 = 12 次。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-a05-2',
    lesson: 'a/05-nested-loops',
    prompt: '下面的程式會印出什麼？',
    code: c`int c = 0;
for (int i = 1; i <= 3; i++)
    for (int j = 1; j <= i; j++)
        c++;
cout << c << "\n";`,
    options: ['6', '9', '3', '4'],
    answer: 0,
    explain: '內層跑到 j = i：i = 1 時 1 次，i = 2 時 2 次，i = 3 時 3 次，一共 1 + 2 + 3 = 6 次。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-a05-3',
    lesson: 'a/05-nested-loops',
    prompt: '1 到 5 裡挑兩個不同的數，不分先後，一共有幾種挑法？下面的程式算出的就是這個數，它會印出什麼？',
    code: c`int c = 0;
for (int i = 1; i <= 5; i++)
    for (int j = i + 1; j <= 5; j++)
        c++;
cout << c << "\n";`,
    options: ['25', '20', '15', '10'],
    answer: 3,
    explain: '內層從 i + 1 開始，保證 i < j，每一對只數一次：4 + 3 + 2 + 1 + 0 = 10。從 1 開始的話，(1, 2) 和 (2, 1) 會被數成兩種。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- a/06-integer-traps ----------
  {
    id: 'q-a06-1',
    lesson: 'a/06-integer-traps',
    prompt: '下面的程式會印出什麼？',
    code: c`cout << -7 / 2 << " " << -7 % 2 << "\n";`,
    options: ['-4 1', '-3 -1', '-3 1', '-4 -1'],
    answer: 1,
    explain: '整數除法往 0 的方向丟掉小數：−3.5 變成 −3。餘數的正負號跟著被除數，是 −1。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-a06-2',
    lesson: 'a/06-integer-traps',
    prompt: 'a 個人搭車，每台車坐 b 個人（a、b 都是正整數），至少要幾台車？空格應該填什麼？',
    code: c`int cars = ____;`,
    options: ['a / b', 'a / b + 1', '(a + b) / b', '(a + b - 1) / b'],
    codeOptions: true,
    answer: 3,
    explain: '無條件進位。a 剛好是 b 的倍數時，加上 b − 1 不會多出一台；有剩人時，加上 b − 1 一定會多算一台。a / b + 1 在剛好坐滿時會多算。',
    verify: { mode: 'fill', expect: '5 5 6 1', program: `${head}int main() {\n    int t[4][2] = {{23, 5}, {25, 5}, {26, 5}, {1, 5}};\n    for (auto &p : t) {\n        int a = p[0], b = p[1];\n        int cars = ____;\n        cout << cars << " ";\n    }\n}\n` },
  },
  {
    id: 'q-a06-3',
    lesson: 'a/06-integer-traps',
    prompt: '下面的程式會印出什麼？',
    code: c`int n = 1203, r = 0;
while (n > 0) {
    r = r * 10 + n % 10;
    n /= 10;
}
cout << r << "\n";`,
    options: ['1203', '321', '3021', '3201'],
    answer: 2,
    explain: '每一輪拿出個位數接到 r 的後面：3、2、0、1 依序接上，r 變成 3、30、302、3021。中間的 0 也會被接上。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- a/07-bitwise ----------
  {
    id: 'q-a07-1',
    lesson: 'a/07-bitwise',
    prompt: '下面的程式會印出什麼？',
    code: c`cout << (6 & 3) << " " << (6 | 3) << " " << (6 ^ 3) << "\n";`,
    options: ['2 5 7', '9 7 5', '2 7 5', '1 7 6'],
    answer: 2,
    explain: '6 是 110、3 是 011。AND 兩個都是 1 才是 1：010 = 2；OR 有一個是 1 就是 1：111 = 7；XOR 不一樣才是 1：101 = 5。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-a07-2',
    lesson: 'a/07-bitwise',
    prompt: '下面的程式會印出什麼？',
    code: c`cout << (5 << 2) << " " << (20 >> 3) << "\n";`,
    options: ['20 2', '10 2', '20 3', '7 2'],
    answer: 0,
    explain: '左移 2 位等於乘以 4：5 × 4 = 20。右移 3 位等於除以 8 再丟掉小數：20 / 8 = 2。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-a07-3',
    lesson: 'a/07-bitwise',
    prompt: '要判斷 x 的第 k 位（從右邊數，從 0 開始）是不是 1，結果是 1 或 0。空格應該填什麼？',
    code: c`int bit = ____;`,
    options: ['x & k', 'x >> k', '(x >> k) & 1', 'x & (k << 1)'],
    codeOptions: true,
    answer: 2,
    explain: 'x >> k 把第 k 位移到最右邊，再 & 1 只留下最右邊那一位。',
    verify: { mode: 'fill', expect: '1 0 1 1 1', program: `${head}int main() {\n    int t[5][2] = {{13, 0}, {13, 1}, {13, 2}, {13, 3}, {8, 3}};\n    for (auto &p : t) {\n        int x = p[0], k = p[1];\n        int bit = ____;\n        cout << bit << " ";\n    }\n}\n` },
  },
];
