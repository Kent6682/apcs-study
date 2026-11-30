#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int amount;
    cin >> amount;
    int coins[3] = {1, 3, 4};
    const int INF = 1000000000;            // 代表「湊不出來」
    int dp[1001];                          // dp[x]：湊出 x 元最少要幾枚
    dp[0] = 0;                             // 湊 0 元：不用硬幣
    for (int x = 1; x <= amount; x++) {
        dp[x] = INF;
        for (int c : coins) {
            if (c <= x && dp[x - c] != INF) {
                dp[x] = min(dp[x], dp[x - c] + 1);    // 最後一枚是 c 元
            }
        }
    }
    for (int x = 0; x <= amount; x++) cout << x << ":" << dp[x] << " ";
    cout << "\n";
    return 0;
}
