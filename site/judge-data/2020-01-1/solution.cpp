#include <iostream>
using namespace std;

// 回傳能打敗 x 的拳：布（5）贏石頭（0），石頭（0）贏剪刀（2），剪刀（2）贏布（5）
int beats(int x) {
    if (x == 0) return 5;
    if (x == 2) return 0;
    return 2;
}

int main() {
    int f, n;
    cin >> f >> n;
    int y[10];
    for (int i = 0; i < n; i++) cin >> y[i];

    for (int k = 0; k < n; k++) {      // 第 k + 1 輪
        int mine;                      // 哥哥這一輪出的拳
        if (k == 0) mine = f;
        else if (k >= 2 && y[k - 1] == y[k - 2]) mine = beats(y[k - 1]);
        else mine = y[k - 1];

        cout << mine << " ";
        if (mine == beats(y[k])) {
            cout << ": Won at round " << k + 1 << "\n";
            return 0;
        }
        if (y[k] == beats(mine)) {
            cout << ": Lost at round " << k + 1 << "\n";
            return 0;
        }
    }
    cout << ": Drew at round " << n << "\n";
    return 0;
}
