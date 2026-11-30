#include <iostream>
#include <string>
using namespace std;

int R, C;
string room[100];
bool seen[100][100];
int dr[4] = {-1, 0, 1, 0};                 // 北、東、南、西：照順時針排好
int dc[4] = {0, 1, 0, -1};

int main() {
    cin >> R >> C;
    for (int i = 0; i < R; i++) cin >> room[i];
    int r, c;
    string cmd;
    cin >> r >> c >> cmd;
    r--;                                   // 換成從 0 開始
    c--;
    int d = 0;                             // 一開始面向北
    seen[r][c] = true;                     // 起點也算掃過
    int cleaned = 1;

    for (char x : cmd) {
        if (x == 'R') d = (d + 1) % 4;              // 右轉：順時針的下一個方向
        else if (x == 'L') d = (d + 3) % 4;         // 左轉：等於右轉三次
        else {                                      // 'F'：往前一格
            int nr = r + dr[d], nc = c + dc[d];
            if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;   // 前面是牆：不動
            if (room[nr][nc] == '#') continue;                        // 前面是家具：不動
            r = nr;
            c = nc;
            if (!seen[r][c]) {
                seen[r][c] = true;
                cleaned++;
            }
        }
    }
    cout << r + 1 << " " << c + 1 << " " << "NESW"[d] << "\n";
    cout << cleaned << "\n";
    return 0;
}
