#include <iostream>
using namespace std;

int g[100][100], t[100][100];

int main() {
    int R, C;
    cin >> R >> C;
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++)
            cin >> g[r][c];

    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++)
            t[c][R - 1 - r] = g[r][c];     // 順時針轉 90 度

    for (int r = 0; r < C; r++) {          // 轉完之後變成 C 列、R 行
        for (int c = 0; c < R; c++) {
            if (c > 0) cout << " ";
            cout << t[r][c];
        }
        cout << "\n";
    }
    return 0;
}
