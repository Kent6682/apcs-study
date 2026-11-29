#include <iostream>
#include <algorithm>
using namespace std;

int m, n;
int rowOnes[25][26];   // rowOnes[i][j]：第 i 列的前 j 格裡有幾個 1
int colOnes[25][26];   // colOnes[j][i]：第 j 行的前 i 格裡有幾個 1
int memo[25][25][25][25];
bool done[25][25][25][25];

// 還剩第 t 到 b 列、第 l 到 r 行時，把它們全部刪掉最少要翻幾格
int solve(int t, int b, int l, int r) {
    if (t > b || l > r) return 0;          // 已經沒有格子了
    if (done[t][b][l][r]) return memo[t][b][l][r];

    int width = r - l + 1, height = b - t + 1;
    int top = rowOnes[t][r + 1] - rowOnes[t][l];       // 最上面那一列有幾個 1
    int bottom = rowOnes[b][r + 1] - rowOnes[b][l];
    int left = colOnes[l][b + 1] - colOnes[l][t];      // 最左邊那一行有幾個 1
    int right = colOnes[r][b + 1] - colOnes[r][t];

    // 一條邊界變成全 0 要翻「1 的個數」格，變成全 1 要翻「0 的個數」格，取少的
    int best = min(top, width - top) + solve(t + 1, b, l, r);
    best = min(best, min(bottom, width - bottom) + solve(t, b - 1, l, r));
    best = min(best, min(left, height - left) + solve(t, b, l + 1, r));
    best = min(best, min(right, height - right) + solve(t, b, l, r - 1));

    done[t][b][l][r] = true;
    memo[t][b][l][r] = best;
    return best;
}

int main() {
    cin >> m >> n;
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++) {
            int v;
            cin >> v;
            rowOnes[i][j + 1] = rowOnes[i][j] + v;
            colOnes[j][i + 1] = colOnes[j][i] + v;
        }

    cout << solve(0, m - 1, 0, n - 1) << "\n";
    return 0;
}
