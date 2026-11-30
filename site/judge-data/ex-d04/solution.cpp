#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int R, C;
    cin >> R >> C;
    vector<vector<long long>> dp(R, vector<long long>(C));
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            long long x;
            cin >> x;
            if (r == 0 && c == 0) dp[r][c] = x;
            else if (r == 0) dp[r][c] = x + dp[r][c - 1];
            else if (c == 0) dp[r][c] = x + dp[r - 1][c];
            else dp[r][c] = x + min(dp[r - 1][c], dp[r][c - 1]);
        }
    }
    cout << dp[R - 1][C - 1] << "\n";
    return 0;
}
