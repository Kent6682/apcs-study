#include <iostream>
using namespace std;

int g[100][100];
bool used[100][100];

int main() {
    int n, m;
    cin >> n >> m;
    int r = 0, c = 0;   // 目前所在的格子；先用來找最小的那一格
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            cin >> g[i][j];
            if (g[i][j] < g[r][c]) {
                r = i;
                c = j;
            }
        }

    int dr[4] = {-1, 1, 0, 0};
    int dc[4] = {0, 0, -1, 1};
    long long sum = 0;
    while (true) {
        used[r][c] = true;
        sum += g[r][c];

        // 在上下左右還沒走過的格子裡找最小的
        int br = -1, bc = -1;
        for (int k = 0; k < 4; k++) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
            if (used[nr][nc]) continue;
            if (br == -1 || g[nr][nc] < g[br][bc]) {
                br = nr;
                bc = nc;
            }
        }
        if (br == -1) break;   // 沒有路了
        r = br;
        c = bc;
    }

    cout << sum << "\n";
    return 0;
}
