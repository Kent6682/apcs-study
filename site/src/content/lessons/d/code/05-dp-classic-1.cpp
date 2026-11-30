#include <iostream>
#include <algorithm>
using namespace std;

int w[105], v[105];
long long dp[105][10005];                  // dp[i][c]：只考慮前 i 件、背包容量是 c 時，最大的價值

int main() {
    int n, W;
    cin >> n >> W;
    for (int i = 1; i <= n; i++) cin >> w[i] >> v[i];
    for (int i = 1; i <= n; i++) {
        for (int c = 0; c <= W; c++) {
            dp[i][c] = dp[i - 1][c];                                       // 不拿第 i 件
            if (c >= w[i]) dp[i][c] = max(dp[i][c], dp[i - 1][c - w[i]] + v[i]);   // 拿第 i 件
        }
    }
    cout << dp[n][W] << "\n";
    return 0;
}
