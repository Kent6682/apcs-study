#include <iostream>
using namespace std;

int a[50][50];
int dr[4] = {1, 0, -1, 0};                 // 下、右、上、左
int dc[4] = {0, 1, 0, -1};

int main() {
    int R, C;
    cin >> R >> C;
    int r = 0, c = 0, d = 0;
    for (int k = 1; k <= R * C; k++) {
        a[r][c] = k;
        int nr = r + dr[d], nc = c + dc[d];
        if (nr < 0 || nr >= R || nc < 0 || nc >= C || a[nr][nc] != 0) {
            d = (d + 1) % 4;
            nr = r + dr[d];
            nc = c + dc[d];
        }
        r = nr;
        c = nc;
    }
    for (int i = 0; i < R; i++) {
        for (int j = 0; j < C; j++) {
            if (j > 0) cout << " ";
            cout << a[i][j];
        }
        cout << "\n";
    }
    return 0;
}
