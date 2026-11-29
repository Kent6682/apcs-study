#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int R, C;
    cin >> R >> C;
    // h[r][c]：第 r 列，第 c 個和第 c + 1 個路口之間的橫向街道
    // v[r][c]：第 c 行，第 r 列和第 r + 1 列之間的直向街道
    vector<vector<long long>> h(R, vector<long long>(max(C - 1, 0)));
    vector<vector<long long>> v(max(R - 1, 0), vector<long long>(C));
    for (int r = 0; r < R; r++)
        for (int c = 0; c + 1 < C; c++) cin >> h[r][c];
    for (int r = 0; r + 1 < R; r++)
        for (int c = 0; c < C; c++) cin >> v[r][c];

    // enter[c]：剛踏進這一列第 c 個路口時，手上最多有幾分。
    // 可以直接從這裡出發，所以最少是 0。
    vector<long long> enter(C, 0);
    long long answer = 0;   // 直接從最下面一列出發，得 0 分

    for (int r = 0; r + 1 < R; r++) {
        // 在同一列只能一路往右，或一路往左
        vector<long long> goRight(enter), goLeft(enter);
        for (int c = 1; c < C; c++) goRight[c] = max(goRight[c], goRight[c - 1] + h[r][c - 1]);
        for (int c = C - 2; c >= 0; c--) goLeft[c] = max(goLeft[c], goLeft[c + 1] + h[r][c]);

        for (int c = 0; c < C; c++) {
            long long down = max(goRight[c], goLeft[c]) + v[r][c];
            if (r + 1 == R - 1) answer = max(answer, down);   // 踏進最下面一列就結束
            else enter[c] = max(0LL, down);
        }
    }
    cout << answer << "\n";
    return 0;
}
