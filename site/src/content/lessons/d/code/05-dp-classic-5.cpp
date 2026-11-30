#include <iostream>
#include <algorithm>
using namespace std;

long long dp[10005];

int main() {
    // 每件東西只有一件，答案應該是 7，結果印出 9
    int n, W;
    cin >> n >> W;
    for (int i = 0; i < n; i++) {
        int w, v;
        cin >> w >> v;
        for (int c = w; c <= W; c++) {     // 容量由小到大
            dp[c] = max(dp[c], dp[c - w] + v);
        }
    }
    cout << dp[W] << "\n";
    return 0;
}
