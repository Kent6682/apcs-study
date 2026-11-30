#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    // 想算湊出 amount 元最少要幾枚硬幣，結果印出 0
    int amount;
    cin >> amount;
    int coins[3] = {1, 3, 4};
    int dp[1001] = {};                     // 全部從 0 開始
    for (int x = 1; x <= amount; x++) {
        for (int c : coins) {
            if (c <= x) dp[x] = min(dp[x], dp[x - c] + 1);
        }
    }
    cout << "湊 " << amount << " 元最少要 " << dp[amount] << " 枚\n";
    return 0;
}
