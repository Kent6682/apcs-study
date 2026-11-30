#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int, long long>>> adj(n + 1);     // （連到哪個點, 路的長度）
    for (int i = 0; i < m; i++) {
        int a, b;
        long long w;
        cin >> a >> b >> w;
        adj[a].push_back({b, w});
        adj[b].push_back({a, w});
    }
    const long long INF = 4000000000000000000LL;
    vector<long long> dist(n + 1, INF);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;   // 距離小的先出來
    dist[1] = 0;
    pq.push({0, 1});
    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue;                       // 過時的紀錄：u 已經用更短的距離處理過了
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {                 // 經過 u 走到 v 比較近
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    for (int u = 1; u <= n; u++) cout << u << "：" << (dist[u] == INF ? -1 : dist[u]) << "\n";
    return 0;
}
