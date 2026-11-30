#include <iostream>
using namespace std;

int a[100][100];

int main() {
    int R, C;
    cin >> R >> C;
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) cin >> a[r][c];

    for (int s = 0; s <= R + C - 2; s++) {         // 同一條「/」斜線上，r + c 都是 s
        for (int r = 0; r < R; r++) {
            int c = s - r;
            if (c >= 0 && c < C) cout << a[r][c] << " ";
        }
        cout << "\n";
    }
    return 0;
}
