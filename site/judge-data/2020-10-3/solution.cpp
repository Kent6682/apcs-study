#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int m, n;
    cin >> m >> n;

    // best[j]：走到目前這一列的第 j 格為止（包含這一格），最多能拿到多少經驗值
    vector<int> best(n, 0), a(n), fromLeft(n), fromRight(n);

    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) cin >> a[j];

        // 走到這一列的第 j 格，上一步不是從上面下來，就是從左邊或右邊過來。
        // 在同一列裡只能一直往同一個方向走，所以分兩個方向各算一次。
        // fromLeft[j]：從上面下來之後一路往右走到 j
        for (int j = 0; j < n; j++) {
            int come = best[j];                               // 從正上方下來
            if (j > 0) come = max(come, fromLeft[j - 1]);     // 或是從左邊那一格走過來
            fromLeft[j] = come + a[j];
        }
        // fromRight[j]：從上面下來之後一路往左走到 j
        for (int j = n - 1; j >= 0; j--) {
            int come = best[j];
            if (j < n - 1) come = max(come, fromRight[j + 1]);
            fromRight[j] = come + a[j];
        }
        for (int j = 0; j < n; j++) best[j] = max(fromLeft[j], fromRight[j]);
    }

    cout << *max_element(best.begin(), best.end()) << "\n";
    return 0;
}
