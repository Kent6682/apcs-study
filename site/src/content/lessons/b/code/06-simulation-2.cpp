#include <iostream>
#include <string>
using namespace std;

int R, C;
string room[100];
bool seen[100][100];
int dr[4] = {-1, 0, 1, 0};
int dc[4] = {0, 1, 0, -1};

int main() {
    cin >> R >> C;
    for (int i = 0; i < R; i++) cin >> room[i];
    int r, c;
    string cmd;
    cin >> r >> c >> cmd;
    r--;
    c--;
    int d = 0;
    seen[r][c] = true;
    int cleaned = 1;

    for (int i = 0; i < (int)cmd.size(); i++) {
        char x = cmd[i];
        if (x == 'R') d = (d + 1) % 4;
        else if (x == 'L') d = (d + 3) % 4;
        else {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && room[nr][nc] != '#') {
                r = nr;
                c = nc;
                if (!seen[r][c]) {
                    seen[r][c] = true;
                    cleaned++;
                }
            }
        }
        // 除錯用：每做完一個指令，就把狀態印到 cerr
        cerr << "第 " << i + 1 << " 步 " << x << "：在 (" << r + 1 << ", " << c + 1
             << ")，面向 " << "NESW"[d] << "，掃過 " << cleaned << " 格\n";
    }
    cout << r + 1 << " " << c + 1 << " " << "NESW"[d] << "\n";
    cout << cleaned << "\n";
    return 0;
}
