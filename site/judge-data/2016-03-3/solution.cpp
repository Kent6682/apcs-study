#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<pair<int, int>> seg(n);   // (開始, 結束)
    for (auto& s : seg) cin >> s.first >> s.second;
    sort(seg.begin(), seg.end());    // 照開始的座標由小到大排

    long long total = 0;
    int curL = seg[0].first, curR = seg[0].second;   // 目前合併中的這一段
    for (int i = 1; i < n; i++) {
        if (seg[i].first <= curR) {
            // 和目前這一段接得上：把右端延伸出去
            curR = max(curR, seg[i].second);
        } else {
            // 接不上：目前這一段結束，開始新的一段
            total += curR - curL;
            curL = seg[i].first;
            curR = seg[i].second;
        }
    }
    total += curR - curL;

    cout << total << "\n";
    return 0;
}
