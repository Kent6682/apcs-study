#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long dp[100];                     // dp[i]：走到第 i 階有幾種走法
    dp[0] = 1;                             // 還在地面：1 種
    dp[1] = 1;                             // 第 1 階：只能跨 1 階上來
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];     // 最後一步跨 1 階，或最後一步跨 2 階
    }
    for (int i = 0; i <= n; i++) cout << dp[i] << " ";
    cout << "\n";
    return 0;
}
