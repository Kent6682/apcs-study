#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    // 路有長度，卻用 BFS 第一次走到的路線算距離：1 到 5 印出 12，其實最短是 11
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int, long long>>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int a, b;
        long long w;
        cin >> a >> b >> w;
        adj[a].push_back({b, w});
        adj[b].push_back({a, w});
    }
    vector<long long> dist(n + 1, -1);
    queue<int> q;
    dist[1] = 0;
    q.push(1);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (auto [v, w] : adj[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + w;
                q.push(v);
            }
        }
    }
    cout << "1 到 " << n << "：" << dist[n] << "\n";
    return 0;
}
