#include <iostream>
#include <vector>
using namespace std;

vector<int> adj[100];
int parent[100], depth[100], sz[100];

void dfs(int u, int p) {                   // p：u 的父節點
    parent[u] = p;
    sz[u] = 1;
    for (int v : adj[u]) {
        if (v == p) continue;              // 不要走回父節點
        depth[v] = depth[u] + 1;
        dfs(v, u);
        sz[u] += sz[v];                    // 子樹大小：自己加上每個子節點的子樹
    }
}

int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n - 1; i++) {
        int a, b;
        cin >> a >> b;
        adj[a].push_back(b);               // 樹的邊沒有方向，兩邊都要記
        adj[b].push_back(a);
    }
    dfs(1, 0);                             // 以 1 號為根
    for (int u = 1; u <= n; u++) {
        cout << u << "：父節點 " << parent[u] << "，深度 " << depth[u] << "，子樹大小 " << sz[u] << "\n";
    }
    return 0;
}
