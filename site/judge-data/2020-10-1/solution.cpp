#include <iostream>
using namespace std;

int main() {
    int a1, b1, c1, a2, b2, c2, n;
    cin >> a1 >> b1 >> c1;
    cin >> a2 >> b2 >> c2;
    cin >> n;

    // 第一個工廠分到 x1 個人，剩下的 n - x1 個人去第二個工廠。每一種分法都試
    int best = 0;
    for (int x1 = 0; x1 <= n; x1++) {
        int x2 = n - x1;
        int y1 = a1 * x1 * x1 + b1 * x1 + c1;
        int y2 = a2 * x2 * x2 + b2 * x2 + c2;
        // 第一種分法直接當成目前最好的，之後有更大的才換掉
        if (x1 == 0 || y1 + y2 > best) best = y1 + y2;
    }

    cout << best << "\n";
    return 0;
}
