#include <iostream>
using namespace std;

int a[100][100];
int dr[4] = {0, 1, 0, -1};
int dc[4] = {1, 0, -1, 0};

int main() {
    // 想印出螺旋順序，結果在最外圈繞了一圈多，裡面的 6 和 7 沒有印到
    int R, C;
    cin >> R >> C;
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) cin >> a[r][c];

    int r = 0, c = 0, d = 0;
    for (int k = 0; k < R * C; k++) {
        cout << a[r][c] << " ";
        int nr = r + dr[d], nc = c + dc[d];
        if (nr < 0 || nr >= R || nc < 0 || nc >= C) {
            d = (d + 1) % 4;
            nr = r + dr[d];
            nc = c + dc[d];
        }
        r = nr;
        c = nc;
    }
    cout << "\n";
    return 0;
}
