#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int w1, w2, h1, h2;
    cin >> w1 >> w2 >> h1 >> h2;

    int area1 = w1 * w1, area2 = w2 * w2;   // 下半部和上半部的底面積
    int lower = area1 * h1;                 // 下半部裝滿的體積
    int full = lower + area2 * h2;          // 整個杯子裝滿的體積

    int volume = 0;      // 目前杯子裡有多少飲料
    int level = 0;       // 目前的水位高度
    int best = 0;
    for (int i = 0; i < n; i++) {
        int v;
        cin >> v;
        volume = min(volume + v, full);     // 滿了就不會再增加

        // 由體積算出水位：還在下半部，或是已經到上半部
        int now;
        if (volume <= lower) now = volume / area1;
        else now = h1 + (volume - lower) / area2;

        best = max(best, now - level);
        level = now;
    }

    cout << best << "\n";
    return 0;
}
