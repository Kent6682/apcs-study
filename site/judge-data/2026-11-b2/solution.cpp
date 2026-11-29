#include <algorithm>
#include <iostream>
using namespace std;

int R, C;
int board[50][50];

// 從 (r, c) 往 (dr, dc) 的方向走，連續有幾顆 color 色的棋子（不含 (r, c) 自己）
int run(int r, int c, int dr, int dc, int color) {
    int count = 0;
    r += dr;
    c += dc;
    while (r >= 0 && r < R && c >= 0 && c < C && board[r][c] == color) {
        count++;
        r += dr;
        c += dc;
    }
    return count;
}

// 在空格 (r, c) 下一顆 color 色的棋子可以得幾分
int score(int r, int c, int color) {
    // 四條線：橫、直、左上到右下、右上到左下。每條線往兩頭各數一次。
    int dr[4] = {0, 1, 1, 1};
    int dc[4] = {1, 0, 1, -1};
    int total = 0;
    for (int k = 0; k < 4; k++) {
        int len = 1 + run(r, c, dr[k], dc[k], color) + run(r, c, -dr[k], -dc[k], color);
        if (len >= 3) total += len * len;
    }
    return total;
}

int main() {
    cin >> R >> C;
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) cin >> board[r][c];

    int bestR = -1, bestC = -1, best = -1;
    // 由上到下、由左到右看每個空格。只有分數「更高」才換，
    // 所以同分時留下的是列最小、欄最小的那一格。
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) {
            if (board[r][c] != 0) continue;
            int s = max(score(r, c, 1), score(r, c, 2));
            if (s > best) {
                best = s;
                bestR = r;
                bestC = c;
            }
        }

    cout << bestR + 1 << " " << bestC + 1 << " " << best << "\n";
    return 0;
}
