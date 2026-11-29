#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

typedef vector<vector<int>> Photo;

// 把照片順時針轉 90 度。原本 R 列 C 行，轉完變成 C 列 R 行。
Photo rotate(const Photo& p) {
    int R = p.size(), C = p[0].size();
    Photo q(C, vector<int>(R));
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) q[c][R - 1 - r] = p[r][c];
    return q;
}

// 兩張照片有幾個位置的數值相同。大小不一樣就不能比，回傳 0。
int same(const Photo& a, const Photo& b) {
    if (a.size() != b.size() || a[0].size() != b[0].size()) return 0;
    int count = 0;
    for (size_t r = 0; r < a.size(); r++)
        for (size_t c = 0; c < a[0].size(); c++)
            if (a[r][c] == b[r][c]) count++;
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int R, C;
    cin >> R >> C;
    Photo a(R, vector<int>(C)), b(R, vector<int>(C));
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) cin >> a[r][c];
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) cin >> b[r][c];

    // b 轉 0、90、180、270 度，四種都和 a 比一次
    int best = 0;
    for (int turn = 0; turn < 4; turn++) {
        best = max(best, same(a, b));
        b = rotate(b);
    }

    // 先乘 100 再除，整數除法會捨去小數
    cout << best * 100 / (R * C) << "%\n";
    return 0;
}
