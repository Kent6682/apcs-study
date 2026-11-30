#include <iostream>
#include <vector>
using namespace std;

vector<int> adj[100];
int sz[100];

void dfs(int u, int p) {
    sz[u] = 1;
    for (int v : adj[u]) {
        if (v == p) continue;
        dfs(v, u);
        sz[u] += sz[v];
    }
}

int main() {
    // 想算整棵樹有幾個節點（應該是 7），結果只算到 2 個
    int n;
    cin >> n;
    for (int i = 0; i < n - 1; i++) {
        int a, b;
        cin >> a >> b;
        adj[a].push_back(b);               // 只記了一個方向
    }
    dfs(1, 0);
    cout << "整棵樹有 " << sz[1] << " 個節點\n";
    return 0;
}
