#include <iostream>
using namespace std;

int g[100][100];
int dr[4] = {-1, 1, 0, 0};                 // 上、下、左、右
int dc[4] = {0, 0, -1, 1};

int main() {
    int R, C;
    cin >> R >> C;
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++)
            cin >> g[r][c];

    int peaks = 0;
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            bool highest = true;
            for (int d = 0; d < 4; d++) {
                int nr = r + dr[d], nc = c + dc[d];                    // 鄰居的位置
                if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;  // 超出地圖，沒有這個鄰居
                if (g[nr][nc] >= g[r][c]) highest = false;
            }
            if (highest) {
                peaks++;
                cout << "第 " << r + 1 << " 列第 " << c + 1 << " 行：" << g[r][c] << "\n";
            }
        }
    }
    cout << "共 " << peaks << " 個\n";
    return 0;
}
