#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> cost(n + 1);
    for (int i = 1; i <= n; i++) cin >> cost[i];
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    // 從城市 1 開始一層一層往外走，記下走訪順序和每個城市的上一層是誰
    vector<int> order, parent(n + 1, 0);
    order.push_back(1);
    for (int i = 0; i < (int)order.size(); i++) {
        int u = order[i];
        for (int v : adj[u]) {
            if (v != parent[u]) {
                parent[v] = u;
                order.push_back(v);
            }
        }
    }

    // on[u] ：u 設堡壘時，u 往下這一整塊的最小花費
    // off[u]：u 不設堡壘時，u 往下這一整塊的最小花費
    vector<long long> on(n + 1), off(n + 1, 0);
    for (int i = 1; i <= n; i++) on[i] = cost[i];

    // 把走訪順序倒過來，每個城市都會比它的上一層先算完
    for (int i = n - 1; i >= 1; i--) {
        int u = order[i], p = parent[u];
        on[p] += min(on[u], off[u]);   // p 有設：u 設不設都可以
        off[p] += on[u];               // p 沒設：u 一定要設
    }
    cout << min(on[1], off[1]) << "\n";
    return 0;
}
