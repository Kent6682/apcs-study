#include <iostream>
using namespace std;

int g[100][100];                           // 100 列、每列 100 格

int main() {
    int R, C;
    cin >> R >> C;                         // R 列、C 行
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++)
            cin >> g[r][c];                // 第 r 列、第 c 行

    for (int r = 0; r < R; r++) {          // 每一列的總和
        int sum = 0;
        for (int c = 0; c < C; c++) sum += g[r][c];
        cout << "第 " << r + 1 << " 列：" << sum << "\n";
    }
    for (int c = 0; c < C; c++) {          // 每一行的總和：外層換成 c
        int sum = 0;
        for (int r = 0; r < R; r++) sum += g[r][c];
        cout << "第 " << c + 1 << " 行：" << sum << "\n";
    }
    return 0;
}
