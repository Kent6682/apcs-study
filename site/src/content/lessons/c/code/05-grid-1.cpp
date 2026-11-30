#include <iostream>
using namespace std;

int a[100][100];
bool seen[100][100];
int dr[4] = {0, 1, 0, -1};                 // 右、下、左、上：照順時針排
int dc[4] = {1, 0, -1, 0};

int main() {
    int R, C;
    cin >> R >> C;
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) cin >> a[r][c];

    int r = 0, c = 0, d = 0;               // 從左上角出發，面向右
    for (int k = 0; k < R * C; k++) {
        cout << a[r][c] << " ";
        seen[r][c] = true;
        int nr = r + dr[d], nc = c + dc[d];
        if (nr < 0 || nr >= R || nc < 0 || nc >= C || seen[nr][nc]) {
            d = (d + 1) % 4;               // 前面走不了：右轉
            nr = r + dr[d];
            nc = c + dc[d];
        }
        r = nr;
        c = nc;
    }
    cout << "\n";
    return 0;
}
