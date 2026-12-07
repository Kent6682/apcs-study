// 小測驗 for the C-level lessons.
import { MAIN, c } from '../../lib/quiz.ts';
import type { QuizQuestion } from '../../lib/quiz.ts';

const head = '#include <bits/stdc++.h>\nusing namespace std;\n';
/** The code is functions plus main, without the includes. */
const PROG = `${head}{{code}}\n`;

export const QUIZ_C: QuizQuestion[] = [
  // ---------- c/01-functions ----------
  {
    id: 'q-c01-1',
    lesson: 'c/01-functions',
    prompt: '下面的程式會印出什麼？',
    code: c`void f(int a, int& b) {
    a += 10;
    b += 10;
}

int main() {
    int x = 1, y = 2;
    f(x, y);
    cout << x << " " << y << "\n";
}`,
    options: ['11 12', '1 2', '11 2', '1 12'],
    answer: 3,
    explain: 'a 沒有 &，拿到的是 x 的複製品，改了不影響 x。b 有 &，就是 y 本人，所以 y 變成 12。',
    verify: { mode: 'output', program: PROG },
  },
  {
    id: 'q-c01-2',
    lesson: 'c/01-functions',
    prompt: '下面的程式會印出什麼？',
    code: c`int find(vector<int>& v, int x) {
    for (int i = 0; i < (int)v.size(); i++)
        if (v[i] == x) return i;
    return -1;
}

int main() {
    vector<int> v = {4, 7, 7, 2};
    cout << find(v, 7) << " " << find(v, 5) << "\n";
}`,
    options: ['1 -1', '2 -1', '1 0', '2 0'],
    answer: 0,
    explain: 'return 會立刻結束函式：第一次找到 7 是在第 1 個位置，直接回傳 1。5 找不到，迴圈跑完才回傳 −1。',
    verify: { mode: 'output', program: PROG },
  },
  {
    id: 'q-c01-3',
    lesson: 'c/01-functions',
    prompt: '下面的程式會印出什麼？（gcd 是最大公因數）',
    code: c`cout << gcd(12, 18) << " " << 12 / gcd(12, 18) * 18 << "\n";`,
    options: ['6 216', '6 36', '3 36', '6 72'],
    answer: 1,
    explain: '12 和 18 的最大公因數是 6。最小公倍數 = 12 ÷ 6 × 18 = 36，先除再乘比較不會溢位。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- c/02-recursion ----------
  {
    id: 'q-c02-1',
    lesson: 'c/02-recursion',
    prompt: '下面的程式會印出什麼？',
    code: c`int f(int n) {
    if (n == 0) return 0;
    return n % 10 + f(n / 10);
}

int main() {
    cout << f(2026) << "\n";
}`,
    options: ['2026', '6', '10', '8'],
    answer: 2,
    explain: 'f(n) 是個位數加上「去掉個位數之後」的 f。一路拆下去，就是每一位數字的和：2 + 0 + 2 + 6 = 10。',
    verify: { mode: 'output', program: PROG },
  },
  {
    id: 'q-c02-2',
    lesson: 'c/02-recursion',
    prompt: '下面的程式會印出什麼？',
    code: c`int calls = 0;

int f(int n) {
    calls++;
    if (n <= 1) return n;
    return f(n - 1) + f(n - 2);
}

int main() {
    f(4);
    cout << calls << "\n";
}`,
    options: ['4', '5', '16', '9'],
    answer: 3,
    explain: 'f(4) 呼叫 f(3) 和 f(2)，f(3) 又呼叫 f(2) 和 f(1)……畫出遞迴樹一共 9 個節點。f(2) 被重複算了兩次，這就是需要記憶化的原因。',
    verify: { mode: 'output', program: PROG },
  },
  {
    id: 'q-c02-3',
    lesson: 'c/02-recursion',
    prompt: '下面的程式會印出什麼？',
    code: c`void p(int n) {
    if (n == 0) return;
    p(n - 1);
    cout << n << " ";
}

int main() {
    p(3);
}`,
    options: ['1 2 3', '3 2 1', '3 2 1 0', '0 1 2 3'],
    answer: 0,
    explain: '印出寫在遞迴呼叫的後面：p(3) 要等 p(2) 做完才印 3，p(2) 又要等 p(1)……所以最先印的是 1。',
    verify: { mode: 'output', program: PROG },
  },

  // ---------- c/03-stack ----------
  {
    id: 'q-c03-1',
    lesson: 'c/03-stack',
    prompt: '下面的程式會印出什麼？',
    code: c`stack<int> st;
st.push(1);
st.push(2);
st.push(3);
st.pop();
st.push(4);
cout << st.top() << " " << st.size() << "\n";`,
    options: ['3 3', '4 3', '1 3', '4 4'],
    answer: 1,
    explain: 'pop 拿掉的是最後放進去的 3，接著放進 4。stack 裡由下到上是 1 2 4，最上面是 4，一共 3 個。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-c03-2',
    lesson: 'c/03-stack',
    prompt: '下列哪一串括號配對正確？',
    options: ['([)]', '(()', '())(', '([]{})'],
    answer: 3,
    explain: '每個右括號都要對上最近、還沒配對的左括號，而且全部讀完後不能剩下左括號。([)] 的 ) 遇到的是 [；(() 最後剩一個 (；())( 第三個字元就沒有左括號可以配。',
    verify: {
      mode: 'output',
      program: `${head}bool ok(const string& s) {
    stack<char> st;
    for (char ch : s) {
        if (ch == '(' || ch == '[' || ch == '{') st.push(ch);
        else {
            char want = ch == ')' ? '(' : ch == ']' ? '[' : '{';
            if (st.empty() || st.top() != want) return false;
            st.pop();
        }
    }
    return st.empty();
}
int main() {
    const char *opt[{{count}}] = {{options}};
    for (auto s : opt) if (ok(s)) cout << s << "\\n";
}
`,
    },
  },
  {
    id: 'q-c03-3',
    lesson: 'c/03-stack',
    prompt: '用 stack 計算後序運算式 3 4 + 2 *。下面的程式會印出什麼？',
    code: c`stack<int> st;
string tokens[5] = {"3", "4", "+", "2", "*"};
for (string t : tokens) {
    if (t == "+" || t == "*") {
        int b = st.top(); st.pop();
        int a = st.top(); st.pop();
        st.push(t == "+" ? a + b : a * b);
    } else st.push(stoi(t));
}
cout << st.top() << "\n";`,
    options: ['11', '24', '14', '10'],
    answer: 2,
    explain: '3、4 放進去；遇到 + 拿出 4 和 3，放回 7；2 放進去；遇到 * 拿出 2 和 7，放回 14。也就是 (3 + 4) × 2。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- c/04-queue-bfs ----------
  {
    id: 'q-c04-1',
    lesson: 'c/04-queue-bfs',
    prompt: '下面的程式會印出什麼？',
    code: c`queue<int> q;
q.push(1);
q.push(2);
q.push(3);
q.pop();
q.push(q.front());
q.pop();
cout << q.front() << " " << q.back() << "\n";`,
    options: ['3 2', '2 3', '2 2', '1 2'],
    answer: 0,
    explain: '1 2 3 排隊；pop 讓最前面的 1 離開；最前面的 2 再排到最後面變成 2 3 2，然後 pop 掉前面那個 2，剩下 3 2。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-c04-2',
    lesson: 'c/04-queue-bfs',
    prompt: '從 1 出發，每一步可以 +1 或 ×2，最少幾步可以變成 10？下面用 BFS 來算，會印出什麼？',
    code: c`vector<int> dist(21, -1);
queue<int> q;
dist[1] = 0;
q.push(1);
while (!q.empty()) {
    int x = q.front();
    q.pop();
    for (int y : {x + 1, x * 2}) {
        if (y > 20 || dist[y] != -1) continue;
        dist[y] = dist[x] + 1;
        q.push(y);
    }
}
cout << dist[10] << "\n";`,
    options: ['3', '5', '4', '9'],
    answer: 2,
    explain: 'BFS 不只能用在地圖：每個數是一個狀態，每步代價一樣。最少是 4 步：1 → 2 → 4 → 5 → 10。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-c04-3',
    lesson: 'c/04-queue-bfs',
    prompt: '用 BFS 求迷宮的最少步數時，一個格子應該在什麼時候標記成「走過了」？',
    options: ['從 queue 取出它的時候', '放進 queue 的時候', '整個 BFS 結束之後', '不用標記，BFS 不會重複走'],
    answer: 1,
    explain: '放進 queue 時就設定步數、標記走過。等到取出時才標記，同一格可能在那之前被好幾個鄰居放進 queue 很多次，變得很慢。',
  },

  // ---------- c/05-grid ----------
  {
    id: 'q-c05-1',
    lesson: 'c/05-grid',
    prompt: '把座標換成編號 id = r × C + c。下面的程式會印出什麼？',
    code: c`int C = 5;
int id = 2 * C + 3;
cout << id << " " << id / C << " " << id % C << "\n";`,
    options: ['13 3 2', '13 2 3', '11 2 3', '10 2 3'],
    answer: 1,
    explain: '(2, 3) 的編號是 2 × 5 + 3 = 13。反過來，13 / 5 = 2 是列，13 % 5 = 3 是行。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-c05-2',
    lesson: 'c/05-grid',
    prompt: '4 列 4 行的表格裡，r + c = 3 的格子有幾個？下面的程式數的就是這個，它會印出什麼？',
    code: c`int cnt = 0;
for (int r = 0; r < 4; r++)
    for (int c = 0; c < 4; c++)
        if (r + c == 3) cnt++;
cout << cnt << "\n";`,
    options: ['3', '7', '4', '16'],
    answer: 2,
    explain: 'r + c 相同的格子在同一條「/」斜線上：(0, 3)、(1, 2)、(2, 1)、(3, 0)，一共 4 格。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-c05-3',
    lesson: 'c/05-grid',
    prompt: '螺旋走訪：從左上角往右走，什麼時候要右轉？',
    options: ['每走 3 步就右轉一次', '只有碰到邊界的時候', '前面是邊界，或是已經走過的格子', '走到對角線上的時候'],
    answer: 2,
    explain: '外圈走完之後，原本的邊界被「走過的格子」取代。只在碰到邊界時轉彎，就會一直繞最外圈，收不進去。',
  },

  // ---------- c/06-dfs ----------
  {
    id: 'q-c06-1',
    lesson: 'c/06-dfs',
    prompt: '# 是陸地、. 是水，上下左右相連的陸地算同一座島。這張地圖有幾座島？',
    code: c`##.#
.#..
..##
#...`,
    options: ['3', '4', '5', '6'],
    answer: 1,
    explain: '左上角的 3 格相連是一座；右上角單獨的 1 格；第三列右邊相連的 2 格；左下角的 1 格。斜對角不算相連，一共 4 座。',
    verify: {
      mode: 'output',
      program: `${head}vector<string> g = {"##.#", ".#..", "..##", "#..."};
bool seen[4][4];
void dfs(int r, int c) {
    if (r < 0 || r >= 4 || c < 0 || c >= 4 || g[r][c] != '#' || seen[r][c]) return;
    seen[r][c] = true;
    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
}
int main() {
    int n = 0;
    for (int r = 0; r < 4; r++)
        for (int c = 0; c < 4; c++)
            if (g[r][c] == '#' && !seen[r][c]) { n++; dfs(r, c); }
    cout << n << "\\n";
}
`,
    },
  },
  {
    id: 'q-c06-2',
    lesson: 'c/06-dfs',
    prompt: '下面的程式會印出什麼？',
    code: c`vector<int> adj[5];
bool seen[5];

void dfs(int u) {
    seen[u] = true;
    cout << u << " ";
    for (int v : adj[u])
        if (!seen[v]) dfs(v);
}

int main() {
    adj[1] = {2, 3};
    adj[2] = {4, 1};
    adj[3] = {1};
    adj[4] = {2};
    dfs(1);
}`,
    options: ['1 2 3 4', '1 3 2 4', '1 2 4 3', '1 4 2 3'],
    answer: 2,
    explain: 'DFS 一路走到底再回頭：1 先走到 2，2 再走到 4；4 沒有沒走過的鄰居，退回 2、再退回 1，才輪到 3。',
    verify: { mode: 'output', program: PROG },
  },
  {
    id: 'q-c06-3',
    lesson: 'c/06-dfs',
    prompt: '用 DFS 數「從左上走到右下的所有路徑」時，從一格回到上一層之前，要把它改回「沒走過」。為什麼？',
    options: ['讓程式跑得比較快', '讓別條路之後還能經過這一格', '避免遞迴太深', '找連通區塊時也要這樣做'],
    answer: 1,
    explain: '不還原的話，第一條路走過的格子一直被當成走過，之後的路都不能經過它們，就少算很多條。反過來，找連通區塊時不能還原，否則會重複走。',
  },

  // ---------- c/07-enumeration ----------
  {
    id: 'q-c07-1',
    lesson: 'c/07-enumeration',
    prompt: '下面的程式會印出什麼？',
    code: c`int a[3] = {2, 3, 5}, cnt = 0;
for (int mask = 0; mask < (1 << 3); mask++) {
    int s = 0;
    for (int i = 0; i < 3; i++)
        if (mask & (1 << i)) s += a[i];
    if (s == 5) cnt++;
}
cout << cnt << "\n";`,
    options: ['1', '3', '8', '2'],
    answer: 3,
    explain: 'mask 從 0 到 7 列出全部 8 種選法。總和是 5 的有兩種：只選 5，或選 2 和 3。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-c07-2',
    lesson: 'c/07-enumeration',
    prompt: '下面的程式會印出什麼？',
    code: c`vector<int> v = {2, 1, 3};
int c = 0;
do {
    c++;
} while (next_permutation(v.begin(), v.end()));
cout << c << "\n";`,
    options: ['6', '4', '3', '1'],
    answer: 1,
    explain: 'next_permutation 從目前的順序往後找：2 1 3、2 3 1、3 1 2、3 2 1，一共 4 種。前面的 1 2 3 和 1 3 2 沒有列到，所以要先 sort。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-c07-3',
    lesson: 'c/07-enumeration',
    prompt: 'n = 25 個東西，每個選或不選，要把所有選法都列出來，每種選法再花 25 步檢查。大約要做幾步？',
    options: ['大約 625 步', '大約 8 億步，可能超過時間', '大約 2 萬 5 千步', '大約 25! 步'],
    answer: 1,
    explain: '選法有 2²⁵ ≈ 3300 萬種，每種 25 步，大約 8 億步，超過一秒大約一億步的估計。動手前先估計：可能的數量乘上每種的步數。',
    verify: {
      mode: 'output',
      program: `${head}int main() {
    const char *opt[{{count}}] = {{options}};
    long long steps = (1LL << 25) * 25;
    if (steps > 700000000LL && steps < 900000000LL) cout << opt[1] << "\\n";
}
`,
    },
  },

  // ---------- c/08-binary-search ----------
  {
    id: 'q-c08-1',
    lesson: 'c/08-binary-search',
    prompt: '下面的程式會印出什麼？',
    code: c`vector<int> a = {1, 3, 3, 3, 5, 8};
cout << lower_bound(a.begin(), a.end(), 3) - a.begin() << " "
     << upper_bound(a.begin(), a.end(), 3) - a.begin() << "\n";`,
    options: ['1 3', '1 4', '0 4', '2 4'],
    answer: 1,
    explain: 'lower_bound 是第一個 ≥ 3 的位置 1，upper_bound 是第一個 > 3 的位置 4。兩個相減就是 3 出現的次數 3。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-c08-2',
    lesson: 'c/08-binary-search',
    prompt: '1 到 1000 之間猜一個數，每次猜範圍的正中間，會被告知太大或太小。最多要猜幾次一定猜到？',
    options: ['10', '100', '500', '32'],
    answer: 0,
    explain: '每猜一次範圍少一半：1000、500、250……大約 log₂1000 ≈ 10 次。2¹⁰ = 1024 比 1000 大，所以 10 次一定夠。',
    verify: {
      mode: 'output',
      program: `${head}int main() {
    int worst = 0;
    for (int x = 1; x <= 1000; x++) {
        int lo = 1, hi = 1000, k = 0;
        while (lo <= hi) {
            int mid = (lo + hi) / 2;
            k++;
            if (mid == x) break;
            if (mid < x) lo = mid + 1; else hi = mid - 1;
        }
        worst = max(worst, k);
    }
    cout << worst << "\\n";
}
`,
    },
  },
  {
    id: 'q-c08-3',
    lesson: 'c/08-binary-search',
    prompt: '下面的程式會印出什麼？',
    code: c`vector<int> a = {2, 4, 4, 7, 9};
int x = 5, lo = 0, hi = 5;
while (lo < hi) {
    int mid = (lo + hi) / 2;
    if (a[mid] >= x) hi = mid;
    else lo = mid + 1;
}
cout << lo << "\n";`,
    options: ['2', '3', '4', '5'],
    answer: 1,
    explain: '這是「找第一個 ≥ x 的位置」的寫法。第一個 ≥ 5 的是 a[3] = 7，所以印出 3。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- c/09-binary-tree ----------
  {
    id: 'q-c09-1',
    lesson: 'c/09-binary-tree',
    prompt: '節點 1 的左子節點是 2、右子節點是 3，節點 2 的左子節點是 4。下面的程式會印出什麼？',
    code: c`int L[5] = {0, 2, 4, 0, 0}, R[5] = {0, 3, 0, 0, 0};

void in(int u) {
    if (u == 0) return;
    in(L[u]);
    cout << u << " ";
    in(R[u]);
}

int main() {
    in(1);
}`,
    options: ['1 2 4 3', '4 2 3 1', '4 2 1 3', '1 2 3 4'],
    answer: 2,
    explain: '中序是「左子樹 → 自己 → 右子樹」：先走完 1 的左子樹（4 2），再印 1，最後是右子樹的 3。',
    verify: { mode: 'output', program: PROG },
  },
  {
    id: 'q-c09-2',
    lesson: 'c/09-binary-tree',
    prompt: '下面的程式會印出什麼？（高度算的是節點數）',
    code: c`int L[6] = {0, 2, 0, 0, 5, 0}, R[6] = {0, 3, 4, 0, 0, 0};

int h(int u) {
    if (u == 0) return 0;
    return 1 + max(h(L[u]), h(R[u]));
}

int main() {
    cout << h(1) << "\n";
}`,
    options: ['3', '4', '5', '2'],
    answer: 1,
    explain: '1 的左邊是 2，2 的右邊是 4，4 的左邊是 5。最長的路 1 → 2 → 4 → 5 有 4 個節點。',
    verify: { mode: 'output', program: PROG },
  },
  {
    id: 'q-c09-3',
    lesson: 'c/09-binary-tree',
    prompt: '完全二元樹用編號存：節點 i 的左子節點是 2i、右子節點是 2i + 1。節點 6 的父節點和左子節點分別是？',
    options: ['2 和 12', '3 和 7', '3 和 12', '12 和 3'],
    answer: 2,
    explain: '父節點是 i / 2 = 6 / 2 = 3，左子節點是 2 × 6 = 12。',
  },
];
