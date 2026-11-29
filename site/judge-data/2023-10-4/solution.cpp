#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;

    // best[j]：投資期間剛好在今天結束、最多用了 j 張金牌，最大的總收益
    // （也可以是「還沒開始投資」，這時收益是 0）
    vector<long long> best(k + 1, 0);
    long long answer = 0;

    for (int i = 0; i < n; i++) {
        long long gain;
        cin >> gain;
        // j 從大到小更新，這樣用到的 best[j - 1] 還是昨天的值
        for (int j = k; j >= 0; j--) {
            long long take = best[j] + gain;            // 今天拿收益
            long long skip = (j > 0) ? best[j - 1] : 0; // 今天用一張金牌跳過
            best[j] = max({take, skip, 0LL});           // 0：乾脆從明天才開始
            answer = max(answer, best[j]);
        }
    }

    cout << answer << "\n";
    return 0;
}
