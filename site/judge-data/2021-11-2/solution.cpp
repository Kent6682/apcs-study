#include <iostream>
using namespace std;

int m, n;
bool post[100][100];    // 這一格有沒有木樁
bool across[100][100];  // 這一格有沒有左右方向的線
bool updown[100][100];  // 這一格有沒有上下方向的線

// 四個方向：上、下、左、右
const int dr[4] = {-1, 1, 0, 0};
const int dc[4] = {0, 0, -1, 1};

bool inside(int r, int c) { return r >= 0 && r < m && c >= 0 && c < n; }

// 從 (r, c) 往方向 d 一路走，把經過的線清掉，直到碰到木樁或邊界
void clearLine(int r, int c, int d) {
    bool (*line)[100] = (d < 2) ? updown : across;
    r += dr[d];
    c += dc[d];
    while (inside(r, c) && !post[r][c] && line[r][c]) {
        line[r][c] = false;
        r += dr[d];
        c += dc[d];
    }
}

// 從 (r, c) 往方向 d 找最近的木樁，找到的話把中間的格子都拉上線
void connect(int r, int c, int d) {
    bool (*line)[100] = (d < 2) ? updown : across;
    int rr = r + dr[d], cc = c + dc[d];
    while (inside(rr, cc) && !post[rr][cc]) {
        rr += dr[d];
        cc += dc[d];
    }
    if (!inside(rr, cc)) return;   // 這個方向沒有木樁
    rr -= dr[d];
    cc -= dc[d];
    while (rr != r || cc != c) {   // 從那根木樁往回走到自己，沿路拉線
        line[rr][cc] = true;
        rr -= dr[d];
        cc -= dc[d];
    }
}

int area() {
    int count = 0;
    for (int r = 0; r < m; r++)
        for (int c = 0; c < n; c++)
            if (post[r][c] || across[r][c] || updown[r][c]) count++;
    return count;
}

int main() {
    int h;
    cin >> m >> n >> h;

    int largest = 0;
    for (int k = 0; k < h; k++) {
        int r, c, t;
        cin >> r >> c >> t;
        if (t == 0) {
            // 這一格如果有線經過，先把整條線拆掉
            if (across[r][c]) {
                across[r][c] = false;
                clearLine(r, c, 2);
                clearLine(r, c, 3);
            }
            if (updown[r][c]) {
                updown[r][c] = false;
                clearLine(r, c, 0);
                clearLine(r, c, 1);
            }
            post[r][c] = true;
            for (int d = 0; d < 4; d++) connect(r, c, d);
        } else {
            // 拔掉木樁，四個方向接在它身上的線也拆掉
            post[r][c] = false;
            for (int d = 0; d < 4; d++) clearLine(r, c, d);
        }
        int now = area();
        if (now > largest) largest = now;
    }

    cout << largest << "\n" << area() << "\n";
    return 0;
}
