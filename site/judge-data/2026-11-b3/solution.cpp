#include <iostream>
#include <string>
#include <vector>
using namespace std;

int H, W;
vector<string> grid;
int r, c;   // 彈珠現在的位置

// 重力的四個方向，照「下、右、上、左」的順序
int dr[4] = {1, 0, -1, 0};
int dc[4] = {0, 1, 0, -1};

// 讓彈珠往方向 d 滾到停。途中有經過終點就回傳 true。
bool roll(int d) {
    bool reached = false;
    while (true) {
        int nr = r + dr[d], nc = c + dc[d];
        if (nr < 0 || nr >= H || nc < 0 || nc >= W || grid[nr][nc] == '#') break;
        r = nr;
        c = nc;
        if (grid[r][c] == 'E') reached = true;
    }
    return reached;
}

int main() {
    cin >> H >> W;
    grid.resize(H);
    for (int i = 0; i < H; i++) {
        cin >> grid[i];
        for (int j = 0; j < W; j++)
            if (grid[i][j] == 'S') {
                r = i;
                c = j;
            }
    }
    string ops;
    cin >> ops;

    int d = 0;   // 一開始重力朝下
    if (roll(d)) {
        cout << 0 << "\n";
        return 0;
    }
    for (int i = 0; i < (int)ops.size(); i++) {
        if (ops[i] == 'A') d = (d + 1) % 4;   // 換成下一個方向
        else d = (d + 3) % 4;                 // 換回上一個方向（加 3 等於減 1，但不會變成負數）
        if (roll(d)) {
            cout << i + 1 << "\n";
            return 0;
        }
    }
    cout << -1 << "\n";
    return 0;
}
