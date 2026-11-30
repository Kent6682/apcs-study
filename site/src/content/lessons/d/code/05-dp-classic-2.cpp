#include <iostream>
#include <algorithm>
using namespace std;

long long dp[10005];                       // dp[c]：容量是 c 時，目前最大的價值

int main() {
    int n, W;
    cin >> n >> W;
    for (int i = 0; i < n; i++) {
        int w, v;
        cin >> w >> v;
        for (int c = W; c >= w; c--) {     // 容量由大到小：每件東西只會被拿一次
            dp[c] = max(dp[c], dp[c - w] + v);
        }
    }
    cout << dp[W] << "\n";
    return 0;
}
