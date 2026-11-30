#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n), dp(n, 1);            // dp[i]：以 a[i] 結尾的最長遞增子序列長度
    for (int& x : a) cin >> x;
    int best = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (a[j] < a[i]) dp[i] = max(dp[i], dp[j] + 1);    // 接在 a[j] 的後面
        }
        best = max(best, dp[i]);
    }
    for (int x : dp) cout << x << " ";
    cout << "\n最長是 " << best << "\n";
    return 0;
}
