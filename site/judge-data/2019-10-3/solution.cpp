#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, P, L, R;
    cin >> n >> P >> L >> R;
    vector<int> S(n);
    for (auto& v : S) cin >> v;

    vector<int> dist(n, -1);   // 最少幾次操作可以停在這一格；-1 代表還沒到過
    queue<int> q;
    dist[0] = 0;
    q.push(0);
    while (!q.empty()) {
        int at = q.front();
        q.pop();
        int moves[2] = {-L, R};
        for (int k = 0; k < 2; k++) {
            int to = at + moves[k];
            if (to < 0 || to >= n) continue;       // 走出界
            int land = S[to];                      // 走到 to 之後被傳送到這裡
            if (land < 0 || land >= n) continue;   // 被傳送到界外
            if (dist[land] == -1) {
                dist[land] = dist[at] + 1;
                q.push(land);
            }
        }
    }

    cout << dist[P] << "\n";
    return 0;
}
