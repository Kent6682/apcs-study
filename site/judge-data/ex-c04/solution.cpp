#include <iostream>
#include <queue>
#include <string>
using namespace std;

int R, C;
string g[1000];
int dist[1000][1000];
int dr[4] = {-1, 1, 0, 0};
int dc[4] = {0, 0, -1, 1};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> R >> C;
    for (int r = 0; r < R; r++) cin >> g[r];
    int sr = 0, sc = 0, gr = 0, gc = 0;
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            dist[r][c] = -1;
            if (g[r][c] == 'S') { sr = r; sc = c; }
            if (g[r][c] == 'G') { gr = r; gc = c; }
        }
    }
    queue<pair<int, int>> q;
    dist[sr][sc] = 0;
    q.push({sr, sc});
    while (!q.empty()) {
        auto [r, c] = q.front();
        q.pop();
        for (int d = 0; d < 4; d++) {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
            if (g[nr][nc] == '#' || dist[nr][nc] != -1) continue;
            dist[nr][nc] = dist[r][c] + 1;
            q.push({nr, nc});
        }
    }
    cout << dist[gr][gc] << "\n";
    return 0;
}
