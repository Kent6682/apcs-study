#include <iostream>
#include <queue>
#include <string>
#include <vector>
using namespace std;

// 四個方向：0 上、1 右、2 下、3 左
const int dr[4] = {-1, 0, 1, 0};
const int dc[4] = {0, 1, 0, -1};

// 回傳這種水管在方向 d 有沒有開口
bool opens(char pipe, int d) {
    switch (pipe) {
        case 'F': return d == 1 || d == 2;   // 右、下
        case 'H': return d == 1 || d == 3;   // 左、右
        case '7': return d == 3 || d == 2;   // 左、下
        case 'I': return d == 0 || d == 2;   // 上、下
        case 'X': return true;               // 四個方向
        case 'L': return d == 1 || d == 0;   // 右、上
        case 'J': return d == 3 || d == 0;   // 左、上
    }
    return false;                            // '0'：沒有水管
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<string> grid(n);
    for (int i = 0; i < n; i++) cin >> grid[i];

    vector<vector<bool>> seen(n, vector<bool>(m, false));
    int best = 0;

    for (int sr = 0; sr < n; sr++) {
        for (int sc = 0; sc < m; sc++) {
            if (grid[sr][sc] == '0' || seen[sr][sc]) continue;

            // 從還沒走過的水管出發，把接得到的水管全部走一遍
            int size = 0;
            queue<pair<int, int>> todo;
            todo.push({sr, sc});
            seen[sr][sc] = true;
            while (!todo.empty()) {
                int r = todo.front().first, c = todo.front().second;
                todo.pop();
                size++;
                for (int d = 0; d < 4; d++) {
                    if (!opens(grid[r][c], d)) continue;            // 自己這一邊沒有開口
                    int nr = r + dr[d], nc = c + dc[d];
                    if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
                    if (seen[nr][nc]) continue;
                    if (!opens(grid[nr][nc], (d + 2) % 4)) continue; // 對面沒有朝這裡的開口
                    seen[nr][nc] = true;
                    todo.push({nr, nc});
                }
            }
            if (size > best) best = size;
        }
    }

    cout << best << "\n";
    return 0;
}
