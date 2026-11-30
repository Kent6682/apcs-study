#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int n;
vector<vector<pair<int, long long>>> adj;
vector<long long> dist;

int farthest(int s) {
    dist.assign(n + 1, -1);
    queue<int> q;
    dist[s] = 0;
    q.push(s);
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
    int best = s;
    for (int u = 1; u <= n; u++)
        if (dist[u] > dist[best]) best = u;
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n;
    adj.assign(n + 1, {});
    for (int i = 0; i < n - 1; i++) {
        int a, b;
        long long w;
        cin >> a >> b >> w;
        adj[a].push_back({b, w});
        adj[b].push_back({a, w});
    }
    int a = farthest(1);
    int b = farthest(a);
    cout << dist[b] << "\n";
    return 0;
}
