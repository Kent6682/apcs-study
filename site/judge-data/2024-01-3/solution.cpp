#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int p, q, r, m;
    cin >> p >> q >> r >> m;
    int total = p + q + r;

    vector<int> value(total + 1, 0);   // 每個元件送出的訊號
    vector<int> kind(total + 1, 0);    // 邏輯閘的種類，其他元件是 0
    for (int i = 1; i <= p; i++) cin >> value[i];
    for (int i = p + 1; i <= p + q; i++) cin >> kind[i];

    vector<vector<int>> to(total + 1);     // 每個元件的輸出接到哪些元件
    vector<vector<int>> from(total + 1);   // 每個元件的輸入來自哪些元件
    vector<int> waiting(total + 1, 0);     // 還有幾條輸入的訊號沒算出來
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        to[a].push_back(b);
        from[b].push_back(a);
        waiting[b]++;
    }

    // 輸入全部算好的元件才可以計算。一開始只有輸入端口符合。
    vector<int> delay(total + 1, 0);       // 訊號走到這裡最多經過幾個邏輯閘
    queue<int> ready;
    for (int i = 1; i <= total; i++)
        if (waiting[i] == 0) ready.push(i);

    while (!ready.empty()) {
        int u = ready.front();
        ready.pop();

        if (u > p) {   // 輸入端口的值已經給了，其他元件要用輸入算出來
            int x = value[from[u][0]];
            int late = delay[from[u][0]];
            if (from[u].size() > 1) late = max(late, delay[from[u][1]]);

            if (u <= p + q) {              // 邏輯閘
                int y = (from[u].size() > 1) ? value[from[u][1]] : 0;
                if (kind[u] == 1) value[u] = x & y;
                else if (kind[u] == 2) value[u] = x | y;
                else if (kind[u] == 3) value[u] = x ^ y;
                else value[u] = 1 - x;
                delay[u] = late + 1;       // 多經過自己這一個閘
            } else {                       // 輸出端口：直接照抄
                value[u] = x;
                delay[u] = late;
            }
        }

        for (int v : to[u])
            if (--waiting[v] == 0) ready.push(v);
    }

    int longest = 0;
    for (int i = p + q + 1; i <= total; i++) longest = max(longest, delay[i]);
    cout << longest << "\n";
    for (int i = p + q + 1; i <= total; i++) cout << value[i] << (i < total ? " " : "\n");
    return 0;
}
