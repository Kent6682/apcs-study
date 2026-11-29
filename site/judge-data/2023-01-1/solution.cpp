#include <iostream>
using namespace std;

int main() {
    int k;
    cin >> k;

    int best = -1;       // 目前的最高分
    int bestTime = 0;    // 第一次拿到最高分的時間
    int errors = 0;      // 嚴重錯誤的次數
    for (int i = 0; i < k; i++) {
        int t, s;
        cin >> t >> s;
        if (s == -1) errors++;
        // 只有「比目前的最高分還高」才更新，所以同分時留下的是比較早的那一次
        if (s > best) {
            best = s;
            bestTime = t;
        }
    }

    int total = best - k - errors * 2;
    if (total < 0) total = 0;
    cout << total << " " << bestTime << "\n";
    return 0;
}
