#include <iostream>
#include <string>
using namespace std;

int R, C;
string g[100];
long long dp[100][100];                    // dp[r][c]：從左上角走到 (r, c) 有幾種走法

int main() {
    cin >> R >> C;
    for (int r = 0; r < R; r++) cin >> g[r];
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (g[r][c] == '#') { dp[r][c] = 0; continue; }       // 障礙物：走不到
            if (r == 0 && c == 0) { dp[r][c] = 1; continue; }     // 起點
            long long fromUp = (r > 0) ? dp[r - 1][c] : 0;
            long long fromLeft = (c > 0) ? dp[r][c - 1] : 0;
            dp[r][c] = fromUp + fromLeft;                          // 最後一步從上面來，或從左邊來
        }
    }
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) cout << dp[r][c] << " ";
        cout << "\n";
    }
    cout << "走法：" << dp[R - 1][C - 1] << "\n";
    return 0;
}
