#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    int best = 0;
    int run = 0;       // 以目前這棟樓結尾、一路往下的路徑有幾棟樓
    int prev = 0;      // 前一棟樓的高度
    for (int i = 0; i < n; i++) {
        int h;
        cin >> h;
        if (i > 0 && h < prev) run++;   // 比前一棟矮，可以接著滑下來
        else run = 1;                   // 不能接，從這一棟重新開始
        if (run > best) best = run;
        prev = h;
    }

    cout << best << "\n";
    return 0;
}
