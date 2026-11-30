#include <iostream>
#include <iomanip>
#include <queue>
#include <string>
using namespace std;

int R, C;
string g[100];
int dist[100][100];
int dr[4] = {-1, 1, 0, 0};
int dc[4] = {0, 0, -1, 1};

int main() {
    cin >> R >> C;
    for (int r = 0; r < R; r++) cin >> g[r];
    int sr = 0, sc = 0, gr = 0, gc = 0;
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            dist[r][c] = -1;                                 // -1：還沒走到
            if (g[r][c] == 'S') { sr = r; sc = c; }
            if (g[r][c] == 'G') { gr = r; gc = c; }
        }
    }

    queue<pair<int, int>> q;
    dist[sr][sc] = 0;
    q.push({sr, sc});
    while (!q.empty()) {
        auto [r, c] = q.front();                             // 取出最前面的格子
        q.pop();
        for (int d = 0; d < 4; d++) {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
            if (g[nr][nc] == '#' || dist[nr][nc] != -1) continue;   // 牆壁，或已經走到過
            dist[nr][nc] = dist[r][c] + 1;                   // 比現在這格多一步
            q.push({nr, nc});
        }
    }

    for (int r = 0; r < R; r++) {                            // 印出每一格的步數
        for (int c = 0; c < C; c++) {
            if (g[r][c] == '#') cout << setw(3) << "#";
            else cout << setw(3) << dist[r][c];
        }
        cout << "\n";
    }
    cout << "到 G 最少要 " << dist[gr][gc] << " 步\n";
    return 0;
}
