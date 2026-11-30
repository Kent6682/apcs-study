#include <iostream>
#include <vector>
using namespace std;

vector<int> adj[100];                      // adj[u]：從 u 可以直接走到哪些點
bool seen[100];

void dfs(int u) {
    seen[u] = true;
    for (int v : adj[u]) {
        if (!seen[v]) dfs(v);
    }
}

int main() {
    int n, m;
    cin >> n >> m;
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        adj[a].push_back(b);               // 雙向的路，兩邊都要記
        adj[b].push_back(a);
    }
    dfs(1);
    cout << "從 1 號可以到：";
    for (int u = 1; u <= n; u++) {
        if (seen[u]) cout << u << " ";
    }
    cout << "\n";
    return 0;
}
