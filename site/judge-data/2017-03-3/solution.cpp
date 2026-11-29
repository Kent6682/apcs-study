#include <iostream>
using namespace std;

int g[49][49];

int main() {
    int n, dir;
    cin >> n >> dir;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) cin >> g[i][j];

    // 方向 0 左、1 上、2 右、3 下：照這個順序，下一個方向就是順時針轉 90 度
    int dr[4] = {0, -1, 0, 1};
    int dc[4] = {-1, 0, 1, 0};

    int r = n / 2, c = n / 2;
    cout << g[r][c];
    int printed = 1;
    int steps = 1;                      // 目前這個方向要走幾步
    while (printed < n * n) {
        for (int turn = 0; turn < 2 && printed < n * n; turn++) {   // 同樣的步數走兩個方向
            for (int k = 0; k < steps && printed < n * n; k++) {
                r += dr[dir];
                c += dc[dir];
                cout << g[r][c];
                printed++;
            }
            dir = (dir + 1) % 4;
        }
        steps++;
    }
    cout << "\n";
    return 0;
}
