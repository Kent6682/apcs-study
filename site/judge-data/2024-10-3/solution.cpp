#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int M, N;
long long q;
vector<int> grid;      // grid[r * N + c]
vector<int> dist0;     // 從起點走到每一格要幾步（不能穿過石頭），-1 代表走不到
int dr[4] = {1, -1, 0, 0};
int dc[4] = {0, 0, 1, -1};

vector<int> stampOf;   // 每一顆炸彈自己擴散時用的記號，避免每次都清空陣列
int stamp = 0;

// 起點的炸彈半徑是 R 時，總共有幾格被引爆
long long blast(int R) {
    vector<char> boom(M * N, 0);
    long long count = 0;
    queue<int> bombs;            // 已經被引爆、還沒處理的炸彈

    for (int id = 0; id < M * N; id++) {
        if (dist0[id] >= 0 && dist0[id] <= R) {
            boom[id] = 1;
            count++;
            if (grid[id] > 0) bombs.push(id);
        }
    }

    while (!bombs.empty()) {
        int b = bombs.front();
        bombs.pop();
        // 從這顆炸彈往外擴散，最多走 grid[b] 步
        stamp++;
        queue<pair<int, int>> bfs;   // (格子, 還能再走幾步)
        bfs.push({b, grid[b]});
        stampOf[b] = stamp;
        while (!bfs.empty()) {
            int id = bfs.front().first, left = bfs.front().second;
            bfs.pop();
            if (!boom[id]) {
                boom[id] = 1;
                count++;
                if (grid[id] > 0) bombs.push(id);   // 引爆了另一顆炸彈
            }
            if (left == 0) continue;
            int r = id / N, c = id % N;
            for (int k = 0; k < 4; k++) {
                int nr = r + dr[k], nc = c + dc[k];
                if (nr < 0 || nr >= M || nc < 0 || nc >= N) continue;
                int nid = nr * N + nc;
                if (grid[nid] == -1 || stampOf[nid] == stamp) continue;
                stampOf[nid] = stamp;
                bfs.push({nid, left - 1});
            }
        }
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cin >> M >> N >> q;
    grid.resize(M * N);
    int start = 0;
    for (int id = 0; id < M * N; id++) {
        cin >> grid[id];
        if (grid[id] == -2) start = id;
    }

    // 先算起點到每一格的步數
    dist0.assign(M * N, -1);
    stampOf.assign(M * N, 0);
    queue<int> bfs;
    bfs.push(start);
    dist0[start] = 0;
    int farthest = 0;
    while (!bfs.empty()) {
        int id = bfs.front();
        bfs.pop();
        farthest = max(farthest, dist0[id]);
        int r = id / N, c = id % N;
        for (int k = 0; k < 4; k++) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr < 0 || nr >= M || nc < 0 || nc >= N) continue;
            int nid = nr * N + nc;
            if (grid[nid] == -1 || dist0[nid] >= 0) continue;
            dist0[nid] = dist0[id] + 1;
            bfs.push(nid);
        }
    }

    // 半徑越大引爆的格子只會越多，所以可以二分搜最小的半徑
    int lo = 0, hi = farthest;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (blast(mid) >= q) hi = mid;
        else lo = mid + 1;
    }
    cout << lo << "\n";
    return 0;
}
