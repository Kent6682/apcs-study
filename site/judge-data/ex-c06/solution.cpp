#include <iostream>
#include <string>
using namespace std;

int R, C;
string g[200];
bool seen[200][200];
int dr[4] = {-1, 1, 0, 0};
int dc[4] = {0, 0, -1, 1};

int dfs(int r, int c) {
    seen[r][c] = true;
    int area = 1;
    for (int d = 0; d < 4; d++) {
        int nr = r + dr[d], nc = c + dc[d];
        if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
        if (g[nr][nc] != '#' || seen[nr][nc]) continue;
        area += dfs(nr, nc);
    }
    return area;
}

int main() {
    cin >> R >> C;
    for (int r = 0; r < R; r++) cin >> g[r];
    int islands = 0, best = 0;
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (g[r][c] == '#' && !seen[r][c]) {
                islands++;
                int area = dfs(r, c);
                if (area > best) best = area;
            }
        }
    }
    cout << islands << " " << best << "\n";
    return 0;
}
