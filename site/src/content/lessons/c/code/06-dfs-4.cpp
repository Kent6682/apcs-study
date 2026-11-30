#include <iostream>
using namespace std;

int R, C;
bool seen[10][10];
long long paths = 0;
int dr[4] = {-1, 1, 0, 0};
int dc[4] = {0, 0, -1, 1};

void go(int r, int c) {
    if (r == R - 1 && c == C - 1) {
        paths++;
        return;
    }
    for (int d = 0; d < 4; d++) {
        int nr = r + dr[d], nc = c + dc[d];
        if (nr < 0 || nr >= R || nc < 0 || nc >= C || seen[nr][nc]) continue;
        seen[nr][nc] = true;
        go(nr, nc);                        // 回來之後忘了還原
    }
}

int main() {
    // 想數出 3 × 3 的格子從左上走到右下、不重複經過的路有幾條，結果少算了很多
    cin >> R >> C;
    seen[0][0] = true;
    go(0, 0);
    cout << paths << "\n";
    return 0;
}
