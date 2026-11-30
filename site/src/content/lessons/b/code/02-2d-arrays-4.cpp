#include <iostream>
using namespace std;

int g[100][100];

int main() {
    // 想把 2 列 3 行的表格原樣印出來，結果印成了 3 列 2 行，數字也不對
    int R, C;
    cin >> R >> C;
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++)
            cin >> g[r][c];

    for (int r = 0; r < C; r++) {
        for (int c = 0; c < R; c++) cout << g[r][c] << " ";
        cout << "\n";
    }
    return 0;
}
