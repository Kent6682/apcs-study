#include <iostream>
using namespace std;

int main() {
    int R, C, r, c, k;
    cin >> R >> C >> r >> c >> k;          // 盒子的大小、起點（從 0 開始）、走幾步
    int vr = 1, vc = 1;                    // 每一步列和行各變多少：往右下
    for (int i = 0; i < k; i++) {
        if (r + vr < 0 || r + vr >= R) vr = -vr;   // 上下撞牆：列的方向反過來
        if (c + vc < 0 || c + vc >= C) vc = -vc;   // 左右撞牆：行的方向反過來
        r += vr;
        c += vc;
        cout << "(" << r << ", " << c << ") ";
    }
    cout << "\n";
    return 0;
}
