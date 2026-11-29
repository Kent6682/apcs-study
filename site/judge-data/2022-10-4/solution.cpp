#include <cstdlib>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int n;
vector<vector<int>> h;

const int dr[4] = {-1, 0, 1, 0};
const int dc[4] = {0, 1, 0, -1};

// 每一步的高度差都不超過 limit 的話，從左上角走到右下角最少要幾步。走不到回傳 -1
int shortest(int limit) {
    vector<vector<int>> dist(n, vector<int>(n, -1));
    queue<pair<int, int>> todo;
    dist[0][0] = 0;
    todo.push({0, 0});
    while (!todo.empty()) {
        int r = todo.front().first, c = todo.front().second;
        todo.pop();
        for (int d = 0; d < 4; d++) {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue;
            if (dist[nr][nc] != -1) continue;
            if (abs(h[nr][nc] - h[r][c]) > limit) continue;   // 這一步太陡
            dist[nr][nc] = dist[r][c] + 1;
            todo.push({nr, nc});
        }
    }
    return dist[n - 1][n - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cin >> n;
    h.assign(n, vector<int>(n));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) cin >> h[i][j];

    // 二分搜：找最小的 limit，讓右下角走得到
    int lo = 0, hi = 1000000;   // hi 一定走得到
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (shortest(mid) != -1) hi = mid;
        else lo = mid + 1;
    }

    cout << lo << "\n" << shortest(lo) << "\n";
    return 0;
}
