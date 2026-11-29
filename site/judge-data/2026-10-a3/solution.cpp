#include <iostream>
using namespace std;

int main() {
    int n, k, p;
    cin >> n >> k >> p;

    int lo = 100, hi = 0;   // 大家抽到的號碼裡，最小和最大的
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if (x < lo) lo = x;
        if (x > hi) hi = x;
    }

    int count = 0, last = 0;
    int turn = 1;           // 現在輪到第幾位
    for (int v = lo; v <= hi; v++) {
        // 號碼最多兩位數：看十位數和個位數有沒有 k
        if (turn == p && (v / 10 == k || v % 10 == k)) {
            count++;
            last = v;
        }
        turn++;
        if (turn > n) turn = 1;
    }

    cout << count << " " << last << "\n";
    return 0;
}
