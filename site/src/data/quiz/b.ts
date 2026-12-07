// 小測驗 for the B-level lessons.
import { MAIN, c } from '../../lib/quiz.ts';
import type { QuizQuestion } from '../../lib/quiz.ts';

const head = '#include <bits/stdc++.h>\nusing namespace std;\n';

export const QUIZ_B: QuizQuestion[] = [
  // ---------- b/01-arrays ----------
  {
    id: 'q-b01-1',
    lesson: 'b/01-arrays',
    prompt: '下面的程式會印出什麼？',
    code: c`int a[5] = {4, 8, 15, 16, 23};
cout << a[1] + a[4] << "\n";`,
    options: ['27', '31', '12', '39'],
    answer: 1,
    explain: '索引從 0 開始：a[1] 是第二個數 8，a[4] 是最後一個 23，加起來是 31。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-b01-2',
    lesson: 'b/01-arrays',
    prompt: '陣列宣告成 int a[5];。下列哪一個迴圈會用到陣列範圍外的位置？',
    options: ['for (int i = 0; i < 5; i++)', 'for (int i = 4; i >= 0; i--)', 'for (int i = 1; i < 5; i++)', 'for (int i = 0; i <= 5; i++)'],
    codeOptions: true,
    answer: 3,
    explain: 'int a[5] 只有 a[0] 到 a[4]。i <= 5 會跑到 a[5]，已經在陣列外面了。超出範圍不會有錯誤訊息，程式可能默默算錯。',
  },
  {
    id: 'q-b01-3',
    lesson: 'b/01-arrays',
    prompt: '下面的程式會印出什麼？',
    code: c`int cnt[5] = {};
int a[7] = {1, 3, 1, 4, 1, 3, 0};
for (int i = 0; i < 7; i++) cnt[a[i]]++;
cout << cnt[1] << " " << cnt[3] << " " << cnt[2] << "\n";`,
    options: ['1 3 4', '3 2 1', '3 2 0', '2 3 0'],
    answer: 2,
    explain: 'cnt[x] 記錄 x 出現幾次：1 出現 3 次，3 出現 2 次，2 沒有出現，所以是 0。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- b/02-2d-arrays ----------
  {
    id: 'q-b02-1',
    lesson: 'b/02-2d-arrays',
    prompt: '下面的程式會印出什麼？',
    code: c`int g[2][3] = {{1, 2, 3}, {4, 5, 6}};
cout << g[1][0] + g[0][2] << "\n";`,
    options: ['7', '5', '9', '8'],
    answer: 0,
    explain: 'g[r][c] 先列後行。g[1][0] 是第 1 列第 0 行的 4，g[0][2] 是第 0 列第 2 行的 3，加起來是 7。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-b02-2',
    lesson: 'b/02-2d-arrays',
    prompt: '下面的程式會印出什麼？',
    code: c`int g[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
int s = 0;
for (int r = 0; r < 3; r++) s += g[r][1];
cout << s << "\n";`,
    options: ['6', '12', '45', '15'],
    answer: 3,
    explain: '行固定是 1、列從 0 跑到 2，加的是中間那一行：2 + 5 + 8 = 15。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-b02-3',
    lesson: 'b/02-2d-arrays',
    prompt: '地圖有 R 列 C 行。要看的鄰居是 (nr, nc)，存取它之前要確定它在地圖裡。空格應該填什麼？',
    code: c`if (____) { /* 看這一格 */ }`,
    options: ['nr >= 0 && nr <= R && nc >= 0 && nc <= C', 'nr >= 0 && nr < R && nc >= 0 && nc < C', 'nr > 0 && nr < R && nc > 0 && nc < C', 'nr < R && nc < C'],
    codeOptions: true,
    answer: 1,
    explain: '列的範圍是 0 到 R − 1，行的範圍是 0 到 C − 1。寫成 <= R 會把第 R 列（已經在外面）也算進去；只寫 < R 又會漏掉負數。',
    verify: { mode: 'fill', expect: '1 1 0 0 0 1', program: `${head}int main() {\n    int R = 3, C = 4;\n    int t[6][2] = {{0, 0}, {2, 3}, {3, 0}, {0, 4}, {-1, 2}, {1, 1}};\n    for (auto &p : t) {\n        int nr = p[0], nc = p[1];\n        cout << ((____) ? 1 : 0) << " ";\n    }\n}\n` },
  },

  // ---------- b/03-chars ----------
  {
    id: 'q-b03-1',
    lesson: 'b/03-chars',
    prompt: '下面的程式會印出什麼？',
    code: c`char c = 'a' + 2;
cout << c << " " << (int)'A' << "\n";`,
    options: ['c 65', '99 65', 'b 65', 'c A'],
    answer: 0,
    explain: "'a' + 2 是 'c' 的編碼，存進 char 印出來是字元 c。(int)'A' 印出 A 的編碼 65。",
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-b03-2',
    lesson: 'b/03-chars',
    prompt: '下面的程式會印出什麼？',
    code: c`char d = '7';
int x = d - '0';
cout << x * 2 << "\n";`,
    options: ['110', '14', '7', '98'],
    answer: 1,
    explain: "數字字元減掉 '0' 才是它的值：'7' − '0' = 7，乘 2 是 14。直接拿 '7'（編碼 55）乘 2 會得到 110。",
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-b03-3',
    lesson: 'b/03-chars',
    prompt: 'c 是一個小寫字母，要換成對應的大寫字母。空格應該填什麼？',
    code: c`char up = ____;`,
    options: ["c + 'A'", "c - 'A' + 'a'", "c - 'a' + 'A'", "c - 32 + 'a'"],
    codeOptions: true,
    answer: 2,
    explain: "先用 c − 'a' 得到它是第幾個字母，再加上 'A'，就是同一個位置的大寫字母。",
    verify: { mode: 'fill', expect: 'ADZ', program: `${head}int main() {\n    for (char c : string("adz")) {\n        char up = ____;\n        cout << up;\n    }\n}\n` },
  },

  // ---------- b/04-strings ----------
  {
    id: 'q-b04-1',
    lesson: 'b/04-strings',
    prompt: '下面的程式會印出什麼？',
    code: c`string s = "banana";
cout << s.size() << " " << s.substr(2, 3) << "\n";`,
    options: ['6 ana', '5 nan', '6 nan', '6 na'],
    answer: 2,
    explain: 's.size() 是 6。substr(2, 3) 從第 2 個字元（從 0 數）開始取 3 個：n、a、n。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-b04-2',
    lesson: 'b/04-strings',
    prompt: '下面的程式會印出什麼？',
    code: c`string s = "abcabc";
cout << s.find("ca") << " " << s.find("ab", 1) << "\n";`,
    options: ['2 0', '2 3', '3 3', '1 4'],
    answer: 1,
    explain: '"ca" 第一次出現在第 2 個位置。find("ab", 1) 從第 1 個位置才開始找，跳過開頭的 ab，找到第 3 個位置的 ab。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-b04-3',
    lesson: 'b/04-strings',
    prompt: '下面的程式會印出什麼？（true 印成 1，false 印成 0）',
    code: c`string a = "10", b = "9";
cout << (a < b) << " " << (stoi(a) < stoi(b)) << "\n";`,
    options: ['0 1', '1 0', '1 1', '0 0'],
    answer: 1,
    explain: '字串照字典順序比：第一個字元 \'1\' 比 \'9\' 小，所以 "10" < "9" 成立。換成整數後 10 < 9 不成立。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- b/05-vector ----------
  {
    id: 'q-b05-1',
    lesson: 'b/05-vector',
    prompt: '下面的程式會印出什麼？',
    code: c`vector<int> v;
for (int i = 1; i <= 4; i++) v.push_back(i * i);
cout << v.size() << " " << v[2] << " " << v.back() << "\n";`,
    options: ['4 4 16', '3 9 16', '4 9 16', '4 9 9'],
    answer: 2,
    explain: 'v 依序是 1、4、9、16，長度 4。v[2] 是第三個 9，back() 是最後一個 16。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-b05-2',
    lesson: 'b/05-vector',
    prompt: '下面的程式會印出什麼？',
    code: c`vector<int> v(3);
v.push_back(5);
cout << v.size() << " " << v[0] << "\n";`,
    options: ['1 5', '4 5', '3 5', '4 0'],
    answer: 3,
    explain: 'vector<int> v(3) 已經放好 3 個 0，push_back 把 5 接在第 4 個位置。長度是 4，v[0] 還是 0。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-b05-3',
    lesson: 'b/05-vector',
    prompt: '下面的程式會印出什麼？',
    code: c`vector<int> v = {1, 2, 3, 4, 5};
reverse(v.begin() + 1, v.begin() + 4);
for (int x : v) cout << x << " ";`,
    options: ['1 4 3 2 5', '1 5 4 3 2', '4 3 2 1 5', '5 4 3 2 1'],
    answer: 0,
    explain: '範圍包含左端、不包含右端：從 v[1] 到 v[3]，也就是 2 3 4 倒過來，v[4] 的 5 不動。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- b/06-simulation ----------
  {
    id: 'q-b06-1',
    lesson: 'b/06-simulation',
    prompt: '方向用 0 北、1 東、2 南、3 西表示。下面的程式會印出什麼？',
    code: c`string cmd = "RRLRR";
int d = 0;
for (char x : cmd) {
    if (x == 'R') d = (d + 1) % 4;
    else d = (d + 3) % 4;
}
cout << "NESW"[d] << "\n";`,
    options: ['S', 'W', 'E', 'N'],
    answer: 1,
    explain: '右轉加 1、左轉加 3（等於減 1）：0 → 1 → 2 → 1 → 2 → 3，3 是西，印出 W。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-b06-2',
    lesson: 'b/06-simulation',
    prompt: '方向 d 是 0 到 3，照順時針排。要算左轉之後的方向，而且 d = 0 時要得到 3。空格應該填什麼？',
    code: c`d = ____;`,
    options: ['(d - 1) % 4', '(d + 1) % 4', 'd - 1', '(d + 3) % 4'],
    codeOptions: true,
    answer: 3,
    explain: '(0 − 1) % 4 是 −1，負數取餘數還是負的。加 3 再取餘數，效果和減 1 一樣，又不會變成負數。',
    verify: { mode: 'fill', expect: '3 0 1 2', program: `${head}int main() {\n    for (int s = 0; s < 4; s++) {\n        int d = s;\n        d = ____;\n        cout << d << " ";\n    }\n}\n` },
  },
  {
    id: 'q-b06-3',
    lesson: 'b/06-simulation',
    prompt: '3 × 3 的房間，機器人從 (0, 0) 出發、面向東。F 是往前一格，前面是牆就不動；R 是右轉。下面的程式會印出什麼？',
    code: c`int r = 0, c = 0, d = 1;
int dr[4] = {-1, 0, 1, 0}, dc[4] = {0, 1, 0, -1};
string cmd = "FFFRFF";
for (char x : cmd) {
    if (x == 'R') { d = (d + 1) % 4; continue; }
    int nr = r + dr[d], nc = c + dc[d];
    if (nr < 0 || nr >= 3 || nc < 0 || nc >= 3) continue;
    r = nr;
    c = nc;
}
cout << r << " " << c << "\n";`,
    options: ['2 3', '2 2', '3 2', '1 2'],
    answer: 1,
    explain: '往東走到 (0, 1)、(0, 2)，第三個 F 前面是牆，不動。右轉面向南，再走兩步到 (1, 2)、(2, 2)。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- b/07-sort ----------
  {
    id: 'q-b07-1',
    lesson: 'b/07-sort',
    prompt: '下面的程式會印出什麼？',
    code: c`vector<int> v = {5, 2, 9, 1, 5, 6};
sort(v.begin(), v.end());
cout << v[0] << " " << v[v.size() / 2] << " " << v.back() << "\n";`,
    options: ['1 5 6', '1 9 5', '9 5 1', '1 5 9'],
    answer: 3,
    explain: '排好之後是 1 2 5 5 6 9：v[0] 是最小的 1，v[3] 是 5，back() 是最大的 9。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-b07-2',
    lesson: 'b/07-sort',
    prompt: '下面的程式會印出什麼？',
    code: c`vector<pair<int, int>> v = {{2, 7}, {1, 9}, {2, 3}};
sort(v.begin(), v.end());
for (auto p : v) cout << p.first << p.second << " ";`,
    options: ['19 23 27', '19 27 23', '23 27 19', '27 23 19'],
    answer: 0,
    explain: 'pair 先比 first：1 最小，排最前面。兩個 first 都是 2 時再比 second，3 比 7 小。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-b07-3',
    lesson: 'b/07-sort',
    prompt: '下面的程式會印出什麼？',
    code: c`vector<int> v = {3, 1, 3, 2, 1};
sort(v.begin(), v.end());
v.erase(unique(v.begin(), v.end()), v.end());
cout << v.size() << "\n";`,
    options: ['5', '4', '3', '2'],
    answer: 2,
    explain: '排好是 1 1 2 3 3，相同的數連在一起。unique 加 erase 去掉重複，剩 1 2 3 三個不同的數。',
    verify: { mode: 'output', program: MAIN },
  },
];
