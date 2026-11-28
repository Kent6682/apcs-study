#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long t;
    cin >> n >> t;
    vector<long long> bag(n + 2, 0);
    vector<int> nxt(n + 2), prv(n + 2);

    // 最小堆：先比沙包數，再比編號
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> pq;
    for (int i = 1; i <= n; i++) {
        cin >> bag[i];
        nxt[i] = i + 1;       // n + 1 代表「後面沒有關卡了」
        prv[i] = i - 1;
        pq.push({bag[i], i});
    }

    long long score = 0;
    while (!pq.empty()) {
        long long w = pq.top().first;
        int i = pq.top().second;
        pq.pop();
        if (bag[i] != w) continue;   // 過期的紀錄：這關已被搬空或數量變了
        if (w > t) break;            // 最少的都搬不動，結束

        score += w;
        int j = nxt[i];
        bag[i] = 0;
        // 把關卡 i 從串列中拿掉
        nxt[prv[i]] = j;
        prv[j] = prv[i];
        if (j <= n) {
            bag[j] += w;
            pq.push({bag[j], j});
        }
    }
    cout << score << "\n";
    return 0;
}
