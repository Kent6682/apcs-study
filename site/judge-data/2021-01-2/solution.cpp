#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m, k;
    cin >> n >> m >> k;
    vector<vector<int>> q(n, vector<int>(m));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> q[i][j];

    long long best = -1;
    for (int plan = 0; plan < k; plan++) {
        // flow[u][v]：這個方案裡，從城市 u 送到城市 v 的流量總和
        vector<vector<long long>> flow(m, vector<long long>(m, 0));
        for (int i = 0; i < n; i++) {
            int city;
            cin >> city;   // 伺服器 i 放在這個城市
            for (int j = 0; j < m; j++) flow[city][j] += q[i][j];
        }

        long long cost = 0;
        for (int u = 0; u < m; u++) {
            for (int v = 0; v < m; v++) {
                long long f = flow[u][v];
                if (u == v) cost += f;                          // 同一個城市：每單位 1 元
                else if (f <= 1000) cost += f * 3;              // 不同城市：前 1000 單位每單位 3 元
                else cost += 3000 + (f - 1000) * 2;             // 超過 1000 的部分每單位 2 元
            }
        }

        if (best == -1 || cost < best) best = cost;
    }

    cout << best << "\n";
    return 0;
}
