// 小測驗 for the D-level lessons.
import { MAIN, c } from '../../lib/quiz.ts';
import type { QuizQuestion } from '../../lib/quiz.ts';

const head = '#include <bits/stdc++.h>\nusing namespace std;\n';
/** The code is functions plus main, without the includes. */
const PROG = `${head}{{code}}\n`;

export const QUIZ_D: QuizQuestion[] = [
  // ---------- d/01-complexity ----------
  {
    id: 'q-d01-1',
    lesson: 'd/01-complexity',
    prompt: '下面的程式會印出什麼？',
    code: c`int n = 1000, cnt = 0;
for (int i = 1; i < n; i *= 2) cnt++;
cout << cnt << "\n";`,
    options: ['500', '10', '1000', '9'],
    answer: 1,
    explain: 'i 每次乘以 2：1、2、4、…、512，一共 10 個。每次乘 2 或除以 2 的迴圈只跑大約 log₂n 次。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-d01-2',
    lesson: 'd/01-complexity',
    prompt: '題目的 n 最大是 2 × 10⁵，時間限制 1 秒。下列哪一種複雜度的方法最安全？',
    options: ['O(n²)', 'O(n³)', 'O(n log n)', 'O(2ⁿ)'],
    answer: 2,
    explain: 'n log n 大約 3.5 × 10⁶，遠低於一秒大約 10⁸ 次；n² 是 4 × 10¹⁰，太慢了。',
  },
  {
    id: 'q-d01-3',
    lesson: 'd/01-complexity',
    prompt: '下面的程式算最大連續和，會印出什麼？',
    code: c`int a[5] = {2, -5, 3, -1, 4};
int cur = 0, best = a[0];
for (int i = 0; i < 5; i++) {
    cur = max(a[i], cur + a[i]);
    best = max(best, cur);
}
cout << best << "\n";`,
    options: ['4', '8', '3', '6'],
    answer: 3,
    explain: '到 3 的時候，前面那段的和是 −3，不如從 3 重新開始。之後 3 −1 4 這一段的和是 6，最大。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- d/02-greedy ----------
  {
    id: 'q-d02-1',
    lesson: 'd/02-greedy',
    prompt: '每個活動是 {開始, 結束}，一次只能參加一個。下面的程式會印出什麼？',
    code: c`vector<pair<int, int>> v = {{2, 5}, {1, 3}, {6, 8}, {4, 7}, {8, 9}};
sort(v.begin(), v.end(), [](auto a, auto b) { return a.second < b.second; });
int last = 0, cnt = 0;
for (auto [s, e] : v)
    if (s >= last) {
        cnt++;
        last = e;
    }
cout << cnt << "\n";`,
    options: ['2', '4', '3', '5'],
    answer: 2,
    explain: '照結束時間排好，每次選最早結束、又不衝突的：1–3、4–7、8–9，一共 3 個。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-d02-2',
    lesson: 'd/02-greedy',
    prompt: '硬幣是 1、3、4 元。用「每次拿最大、還拿得起的硬幣」湊 6 元，會用幾枚？最少其實要幾枚？',
    options: ['3 枚；最少 2 枚', '2 枚；最少 2 枚', '3 枚；最少 3 枚', '6 枚；最少 2 枚'],
    answer: 0,
    explain: '貪心先拿 4，剩下 2 只能拿兩個 1，共 3 枚；兩個 3 元只要 2 枚。貪心不一定對，要用反例或證明檢查。',
    verify: {
      mode: 'output',
      program: `${head}int main() {
    const char *opt[{{count}}] = {{options}};
    int x = 6, g = 0;
    for (int coin : {4, 3, 1}) while (x >= coin) { x -= coin; g++; }
    vector<int> dp(7, 99);
    dp[0] = 0;
    for (int v = 1; v <= 6; v++) for (int coin : {1, 3, 4}) if (coin <= v) dp[v] = min(dp[v], dp[v - coin] + 1);
    if (g == 3 && dp[6] == 2) cout << opt[0] << "\\n";
}
`,
    },
  },
  {
    id: 'q-d02-3',
    lesson: 'd/02-greedy',
    prompt: '三個人辦事各要 4、1、3 分鐘，排好順序讓大家等待時間的總和最少。下面的程式會印出什麼？',
    code: c`vector<int> t = {4, 1, 3};
sort(t.begin(), t.end());
int wait = 0, total = 0;
for (int x : t) {
    total += wait;
    wait += x;
}
cout << total << "\n";`,
    options: ['8', '5', '12', '0'],
    answer: 1,
    explain: '辦得快的先辦：順序 1、3、4，三個人各等 0、1、4 分鐘，總和 5。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- d/03-prefix-sum ----------
  {
    id: 'q-d03-1',
    lesson: 'd/03-prefix-sum',
    prompt: '下面的程式會印出什麼？',
    code: c`int a[6] = {0, 2, 7, 1, 8, 2};
int P[6] = {0};
for (int i = 1; i <= 5; i++) P[i] = P[i - 1] + a[i];
cout << P[4] - P[1] << "\n";`,
    options: ['18', '16', '10', '9'],
    answer: 1,
    explain: 'P[4] − P[1] 是第 2 個到第 4 個的總和：7 + 1 + 8 = 16。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-d03-2',
    lesson: 'd/03-prefix-sum',
    prompt: 'P[i] 是前 i 個數的總和，P[0] = 0。第 l 個到第 r 個的總和是？',
    code: c`int sum = ____;`,
    options: ['P[r] - P[l]', 'P[r + 1] - P[l]', 'P[r - 1] - P[l - 1]', 'P[r] - P[l - 1]'],
    codeOptions: true,
    answer: 3,
    explain: '前 r 個的總和減掉前 l − 1 個的總和，剩下第 l 個到第 r 個。減 P[l] 會把第 l 個也減掉。',
    verify: { mode: 'fill', expect: '8 6 15', program: `${head}int main() {\n    int a[7] = {0, 3, 1, 4, 1, 5, 9}, P[7] = {0};\n    for (int i = 1; i <= 6; i++) P[i] = P[i - 1] + a[i];\n    int q[3][2] = {{1, 3}, {2, 4}, {4, 6}};\n    for (auto &x : q) {\n        int l = x[0], r = x[1];\n        int sum = ____;\n        cout << sum << " ";\n    }\n}\n` },
  },
  {
    id: 'q-d03-3',
    lesson: 'd/03-prefix-sum',
    prompt: '用差分陣列做「第 2 到 4 天每天加 5、第 3 到 6 天每天加 2」。下面的程式會印出什麼？',
    code: c`int D[8] = {0};
D[2] += 5; D[5] -= 5;
D[3] += 2; D[7] -= 2;
int v = 0;
for (int i = 1; i <= 6; i++) {
    v += D[i];
    cout << v << " ";
}`,
    options: ['0 5 7 7 7 2', '0 5 7 7 2 2', '5 5 7 7 2 2', '0 5 5 7 2 2'],
    answer: 1,
    explain: '對 D 做前綴和：第 2 天開始加 5，第 3 天再加 2，第 5 天把 5 減回來。第 1 天沒有變動，是 0。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- d/04-dp-intro ----------
  {
    id: 'q-d04-1',
    lesson: 'd/04-dp-intro',
    prompt: '每一步可以爬 1 階或 2 階。下面的程式會印出什麼？',
    code: c`int dp[6];
dp[0] = dp[1] = 1;
for (int i = 2; i <= 5; i++) dp[i] = dp[i - 1] + dp[i - 2];
cout << dp[5] << "\n";`,
    options: ['5', '13', '8', '10'],
    answer: 2,
    explain: '最後一步從第 i − 1 或第 i − 2 階上來：1、1、2、3、5、8，走到第 5 階有 8 種走法。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-d04-2',
    lesson: 'd/04-dp-intro',
    prompt: '求「湊出 x 元最少要幾枚硬幣」的 DP，dp[0] = 0。其他的 dp[x] 一開始應該設成什麼？',
    options: ['0', '1', '一個很大的數，代表還湊不出來', '-1'],
    answer: 2,
    explain: '轉移是取最小值。一開始設成 0，min 永遠是 0；設成很大的數，只有真的湊得出來的方法才會把它變小。',
  },
  {
    id: 'q-d04-3',
    lesson: 'd/04-dp-intro',
    prompt: '3 × 3 的方格從左上走到右下，只能往右或往下。下面的程式會印出什麼？',
    code: c`int dp[3][3];
for (int r = 0; r < 3; r++)
    for (int c = 0; c < 3; c++)
        dp[r][c] = (r == 0 || c == 0) ? 1 : dp[r - 1][c] + dp[r][c - 1];
cout << dp[2][2] << "\n";`,
    options: ['6', '9', '4', '8'],
    answer: 0,
    explain: '第一列、第一行都只有 1 種走法，其他格子是上面加左邊：1 1 1 / 1 2 3 / 1 3 6，右下角是 6。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- d/05-dp-classic ----------
  {
    id: 'q-d05-1',
    lesson: 'd/05-dp-classic',
    prompt: '三件東西的（重量, 價值）是 (2, 3)、(3, 4)、(4, 5)，背包容量 5，每件最多拿一次。下面的程式會印出什麼？',
    code: c`int w[3] = {2, 3, 4}, v[3] = {3, 4, 5};
int dp[6] = {0};
for (int i = 0; i < 3; i++)
    for (int c = 5; c >= w[i]; c--)
        dp[c] = max(dp[c], dp[c - w[i]] + v[i]);
cout << dp[5] << "\n";`,
    options: ['8', '5', '7', '9'],
    answer: 2,
    explain: '拿重量 2 和 3 的兩件，剛好 5，價值 3 + 4 = 7。容量由大到小更新，每件東西只會被拿一次。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-d05-2',
    lesson: 'd/05-dp-classic',
    prompt: '0/1 背包（每件最多拿一次）的一維寫法，內層的容量 c 要怎麼跑？',
    options: ['由小到大', '由大到小', '兩種都可以', '從中間往兩邊'],
    answer: 1,
    explain: '由大到小時，用到的 dp[c − w] 還是上一輪的值，同一件東西不會被拿兩次。由小到大是「每件可以拿無限多次」的完全背包。',
  },
  {
    id: 'q-d05-3',
    lesson: 'd/05-dp-classic',
    prompt: '下面的程式算最長遞增子序列的長度，會印出什麼？',
    code: c`vector<int> a = {3, 1, 4, 1, 5, 9, 2, 6}, tails;
for (int x : a) {
    auto it = lower_bound(tails.begin(), tails.end(), x);
    if (it == tails.end()) tails.push_back(x);
    else *it = x;
}
cout << tails.size() << "\n";`,
    options: ['5', '3', '4', '8'],
    answer: 2,
    explain: '例如 1 4 5 9 或 3 4 5 6，長度都是 4。tails 記錄每種長度最小的結尾，最後的長度就是答案。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- d/06-trees ----------
  {
    id: 'q-d06-1',
    lesson: 'd/06-trees',
    prompt: '樹的邊是 1-2、1-3、2-4、2-5，以 1 為根。下面的程式會印出什麼？',
    code: c`vector<int> adj[6];
int sz[6];

void dfs(int u, int p) {
    sz[u] = 1;
    for (int v : adj[u])
        if (v != p) {
            dfs(v, u);
            sz[u] += sz[v];
        }
}

int main() {
    int e[4][2] = {{1, 2}, {1, 3}, {2, 4}, {2, 5}};
    for (auto& x : e) {
        adj[x[0]].push_back(x[1]);
        adj[x[1]].push_back(x[0]);
    }
    dfs(1, 0);
    cout << sz[1] << " " << sz[2] << " " << sz[3] << "\n";
}`,
    options: ['5 2 1', '5 3 1', '4 3 1', '5 3 2'],
    answer: 1,
    explain: '子樹大小是自己加上所有子節點的子樹大小：2 的子樹是 2、4、5，共 3 個；3 是葉子，大小 1；整棵樹 5 個。',
    verify: { mode: 'output', program: PROG },
  },
  {
    id: 'q-d06-2',
    lesson: 'd/06-trees',
    prompt: '樹的 DFS 寫成 dfs(u, p)，多傳一個父節點 p。這個參數是用來做什麼的？',
    options: ['算出深度', '跳過父節點，才不會在兩個點之間來回走', '讓遞迴比較快', '指定從哪個點開始'],
    answer: 1,
    explain: '邊是兩個方向都記的，u 的鄰居裡一定有它的父節點。跳過 p，剩下的就是子節點；樹沒有環，所以不需要 visited 陣列。',
  },
  {
    id: 'q-d06-3',
    lesson: 'd/06-trees',
    prompt: '樹的邊是 1-2、2-3、3-4、2-5。這棵樹的直徑（最遠兩點的距離，算邊數）是多少？',
    options: ['3', '2', '4', '5'],
    answer: 0,
    explain: '最遠的兩點是 1 和 4（1 → 2 → 3 → 4），或是 5 和 4（5 → 2 → 3 → 4），都是 3 條邊。',
    verify: {
      mode: 'output',
      program: `${head}int main() {
    vector<int> adj[6];
    int e[4][2] = {{1, 2}, {2, 3}, {3, 4}, {2, 5}};
    for (auto& x : e) { adj[x[0]].push_back(x[1]); adj[x[1]].push_back(x[0]); }
    int best = 0;
    for (int s = 1; s <= 5; s++) {
        vector<int> d(6, -1);
        queue<int> q;
        d[s] = 0;
        q.push(s);
        while (!q.empty()) { int u = q.front(); q.pop(); for (int v : adj[u]) if (d[v] < 0) { d[v] = d[u] + 1; q.push(v); } }
        for (int t = 1; t <= 5; t++) best = max(best, d[t]);
    }
    cout << best << "\\n";
}
`,
    },
  },

  // ---------- d/07-graphs ----------
  {
    id: 'q-d07-1',
    lesson: 'd/07-graphs',
    prompt: '圖的邊是 1-2、2-3、1-4、4-3、3-5，每條邊一樣長。下面的程式會印出什麼？',
    code: c`vector<int> adj[6];
int e[5][2] = {{1, 2}, {2, 3}, {1, 4}, {4, 3}, {3, 5}};
for (auto& x : e) {
    adj[x[0]].push_back(x[1]);
    adj[x[1]].push_back(x[0]);
}
vector<int> dist(6, -1);
queue<int> q;
dist[1] = 0;
q.push(1);
while (!q.empty()) {
    int u = q.front();
    q.pop();
    for (int v : adj[u])
        if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            q.push(v);
        }
}
cout << dist[5] << " " << dist[4] << "\n";`,
    options: ['2 1', '3 1', '3 2', '4 1'],
    answer: 1,
    explain: '4 和 1 直接相連，距離 1。1 到 5 最少要經過 3 條邊，例如 1 → 2 → 3 → 5。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-d07-2',
    lesson: 'd/07-graphs',
    prompt: '圖的邊有長度（都不是負的），要求起點到每個點的最短距離。應該用哪一種方法？',
    options: ['BFS', 'DFS', '拓撲排序', 'Dijkstra'],
    answer: 3,
    explain: '邊的長度不一樣時，BFS 第一次走到的路線不一定最短。Dijkstra 每次確定距離最小的點，再用它更新鄰居。',
  },
  {
    id: 'q-d07-3',
    lesson: 'd/07-graphs',
    prompt: '邊和長度是 1-2（5）、1-3（2）、3-2（1）、2-4（1）。下面的 Dijkstra 會印出什麼？',
    code: c`vector<pair<int, int>> adj[5];
int e[4][3] = {{1, 2, 5}, {1, 3, 2}, {3, 2, 1}, {2, 4, 1}};
for (auto& x : e) {
    adj[x[0]].push_back({x[1], x[2]});
    adj[x[1]].push_back({x[0], x[2]});
}
vector<int> dist(5, 1e9);
priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;
dist[1] = 0;
pq.push({0, 1});
while (!pq.empty()) {
    auto [d, u] = pq.top();
    pq.pop();
    if (d > dist[u]) continue;
    for (auto [v, w] : adj[u])
        if (d + w < dist[v]) {
            dist[v] = d + w;
            pq.push({dist[v], v});
        }
}
cout << dist[2] << " " << dist[4] << "\n";`,
    options: ['5 6', '3 6', '3 4', '2 4'],
    answer: 2,
    explain: '1 到 2 直接走是 5，經過 3 只要 2 + 1 = 3。2 到 4 再加 1，所以 4 的距離是 4。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- d/08-divide-conquer ----------
  {
    id: 'q-d08-1',
    lesson: 'd/08-divide-conquer',
    prompt: '下面的程式會印出什麼？',
    code: c`long long power(long long a, long long b) {
    if (b == 0) return 1;
    long long h = power(a, b / 2);
    return b % 2 ? h * h * a : h * h;
}

int main() {
    cout << power(3, 5) << "\n";
}`,
    options: ['125', '243', '15', '81'],
    answer: 1,
    explain: 'power(3, 5) 先算 power(3, 2) = 9，9 × 9 = 81，5 是奇數再乘 3，得到 243，也就是 3⁵。',
    verify: { mode: 'output', program: PROG },
  },
  {
    id: 'q-d08-2',
    lesson: 'd/08-divide-conquer',
    prompt: '序列 3 1 2 有幾個逆序數對（前面的數比後面的數大的一對）？',
    options: ['1', '3', '2', '0'],
    answer: 2,
    explain: '(3, 1) 和 (3, 2) 兩對。1 和 2 的順序是對的，不算。',
    verify: {
      mode: 'output',
      program: `${head}int main() {
    int a[3] = {3, 1, 2}, c = 0;
    for (int i = 0; i < 3; i++) for (int j = i + 1; j < 3; j++) if (a[i] > a[j]) c++;
    cout << c << "\\n";
}
`,
    },
  },
  {
    id: 'q-d08-3',
    lesson: 'd/08-divide-conquer',
    prompt: '合併排序為什麼是 O(n log n)？',
    options: ['每個數都要和其他 n 個數比較', '每一層的合併加起來是 n 個數，一共大約 log n 層', '它只切一次就排好了', '它用了二分搜找位置'],
    answer: 1,
    explain: '每次切成兩半，切到只剩一個數大約要 log₂n 層；同一層的所有合併加起來剛好處理 n 個數，每層 O(n)。',
  },

  // ---------- d/09-dsu-heap ----------
  {
    id: 'q-d09-1',
    lesson: 'd/09-dsu-heap',
    prompt: '下面的程式會印出什麼？',
    code: c`priority_queue<int> pq;
for (int x : {5, 1, 8, 3}) pq.push(x);
pq.pop();
cout << pq.top() << "\n";`,
    options: ['1', '3', '8', '5'],
    answer: 3,
    explain: 'priority_queue 預設是最大的先出來。pop 拿掉 8，剩下最大的是 5。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-d09-2',
    lesson: 'd/09-dsu-heap',
    prompt: '四堆沙重 4、3、2、1，每次合併兩堆的費用是兩堆的重量和。下面的程式會印出什麼？',
    code: c`priority_queue<long long, vector<long long>, greater<long long>> pq;
for (int x : {4, 3, 2, 1}) pq.push(x);
long long cost = 0;
while (pq.size() > 1) {
    long long a = pq.top(); pq.pop();
    long long b = pq.top(); pq.pop();
    cost += a + b;
    pq.push(a + b);
}
cout << cost << "\n";`,
    options: ['19', '20', '10', '23'],
    answer: 0,
    explain: '每次合併最輕的兩堆：1 + 2 = 3（費用 3），3 + 3 = 6（累計 9），4 + 6 = 10（累計 19）。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'q-d09-3',
    lesson: 'd/09-dsu-heap',
    prompt: '下面的程式會印出什麼？（true 印成 1，false 印成 0）',
    code: c`int parent[6];

int find(int x) {
    return parent[x] == x ? x : parent[x] = find(parent[x]);
}

int main() {
    for (int i = 1; i <= 5; i++) parent[i] = i;
    parent[find(1)] = find(2);
    parent[find(3)] = find(4);
    parent[find(2)] = find(4);
    cout << (find(1) == find(3)) << " " << (find(1) == find(5)) << "\n";
}`,
    options: ['1 1', '0 0', '0 1', '1 0'],
    answer: 3,
    explain: '先合併 1 和 2、3 和 4，再把 2 那一組接到 4 那一組，1 2 3 4 變成同一組。5 一直自己一組。',
    verify: { mode: 'output', program: PROG },
  },
];
