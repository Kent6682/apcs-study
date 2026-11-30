#include <iostream>
#include <string>
using namespace std;

int R, C;
string g[100];
bool seen[100][100];
int dr[4] = {-1, 1, 0, 0};
int dc[4] = {0, 0, -1, 1};

int dfs(int r, int c) {                    // 走完 (r, c) 所在的整塊陸地，回傳它的面積
    seen[r][c] = true;
    int area = 1;
    for (int d = 0; d < 4; d++) {
        int nr = r + dr[d], nc = c + dc[d];
        if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
        if (g[nr][nc] != '#' || seen[nr][nc]) continue;
        area += dfs(nr, nc);               // 從鄰居繼續走下去，那邊的面積也算進來
    }
    return area;
}

int main() {
    cin >> R >> C;
    for (int r = 0; r < R; r++) cin >> g[r];
    int islands = 0;
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (g[r][c] == '#' && !seen[r][c]) {     // 還沒走過的陸地：發現新的島
                islands++;
                int area = dfs(r, c);
                cout << "第 " << islands << " 座島，面積 " << area << "\n";
            }
        }
    }
    cout << "共 " << islands << " 座島\n";
    return 0;
}
