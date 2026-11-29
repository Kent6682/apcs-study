#include <iostream>
using namespace std;

int main() {
    int H, W, n;
    cin >> H >> W >> n;

    int best = -1;   // -1 代表還沒有找到能用的款式
    for (int i = 0; i < n; i++) {
        int h, w, c, m, s;
        cin >> h >> w >> c >> m >> s;

        // 高和寬都要剛好整除，才能不切磁磚鋪滿
        if (H % h != 0 || W % w != 0) continue;

        int need = (H / h) * (W / w);   // 實際要用幾片
        int buy = need;
        if (buy < m) buy = m;           // 至少要買 m 片

        // 買的錢，扣掉多出來的磁磚轉賣回來的錢
        int cost = buy * c - (buy - need) * s;

        if (best == -1 || cost < best) best = cost;
    }

    cout << best << "\n";
    return 0;
}
