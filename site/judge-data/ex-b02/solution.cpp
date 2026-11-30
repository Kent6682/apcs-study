#include <iostream>
using namespace std;

int g[50][50];
int dr[8] = {-1, -1, -1, 0, 0, 1, 1, 1};
int dc[8] = {-1, 0, 1, -1, 1, -1, 0, 1};

int main() {
    int R, C;
    cin >> R >> C;
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++)
            cin >> g[r][c];
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            int v = -1;
            if (g[r][c] == 0) {
                v = 0;
                for (int d = 0; d < 8; d++) {
                    int nr = r + dr[d], nc = c + dc[d];
                    if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
                    v += g[nr][nc];
                }
            }
            if (c > 0) cout << " ";
            cout << v;
        }
        cout << "\n";
    }
    return 0;
}
