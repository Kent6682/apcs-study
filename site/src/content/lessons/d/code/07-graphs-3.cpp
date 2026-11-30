#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> adj(n + 1);
    vector<int> indeg(n + 1, 0);                   // 還有幾門先修課沒修
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;                             // a 要在 b 之前
        adj[a].push_back(b);
        indeg[b]++;
    }
    queue<int> q;
    for (int u = 1; u <= n; u++) {
        if (indeg[u] == 0) q.push(u);              // 沒有先修課的，現在就能修
    }
    vector<int> order;
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            indeg[v]--;                            // 修完 u，v 的先修課少一門
            if (indeg[v] == 0) q.push(v);
        }
    }
    if ((int)order.size() < n) {
        cout << "有循環，排不出順序\n";
    } else {
        for (int u : order) cout << u << " ";
        cout << "\n";
    }
    return 0;
}
