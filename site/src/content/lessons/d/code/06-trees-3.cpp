#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

vector<int> adj[100];
int dp[100][2];                            // dp[u][1]：邀請 u；dp[u][0]：不邀請 u（都只看 u 的子樹）

void dfs(int u, int p) {
    dp[u][0] = 0;
    dp[u][1] = 1;
    for (int v : adj[u]) {
        if (v == p) continue;
        dfs(v, u);                                     // 先把子節點算好
        dp[u][0] += max(dp[v][0], dp[v][1]);          // 不邀請 u：子節點邀不邀請都可以
        dp[u][1] += dp[v][0];                          // 邀請 u：子節點都不能邀請
    }
}

int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n - 1; i++) {
        int a, b;
        cin >> a >> b;
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    dfs(1, 0);
    cout << "最多邀請 " << max(dp[1][0], dp[1][1]) << " 人\n";
    return 0;
}
