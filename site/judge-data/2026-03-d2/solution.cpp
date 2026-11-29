#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

// 一排數字裡，連續一段（至少一個）的最大總和
long long bestSegment(const vector<long long>& w) {
    long long best = w[0], cur = w[0];
    for (size_t i = 1; i < w.size(); i++) {
        cur = max(w[i], cur + w[i]);   // 接在前面那一段後面，或是從這裡重新開始
        best = max(best, cur);
    }
    return best;
}

// 一排數字裡，連續一段（至少一個）的最小總和
long long worstSegment(const vector<long long>& w) {
    long long worst = w[0], cur = w[0];
    for (size_t i = 1; i < w.size(); i++) {
        cur = min(w[i], cur + w[i]);
        worst = min(worst, cur);
    }
    return worst;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    // 每個數字最多是一張骨牌的前端，也最多是一張骨牌的後端
    vector<int> nxt(n + 1, 0);        // nxt[a]：前端是 a 的骨牌，後端是多少（0 代表沒有）
    vector<long long> weight(n + 1);  // 那張骨牌的權重
    vector<bool> hasPrev(n + 1, false);
    for (int i = 0; i < m; i++) {
        int a, b;
        long long w;
        cin >> a >> b >> w;
        nxt[a] = b;
        weight[a] = w;
        hasPrev[b] = true;
    }

    vector<bool> visited(n + 1, false);
    long long answer = -1e18;

    // 一、直線：從沒有骨牌接進來的數字出發，一路走到底
    for (int s = 1; s <= n; s++) {
        if (hasPrev[s] || nxt[s] == 0) continue;
        vector<long long> w;
        for (int u = s; nxt[u] != 0; u = nxt[u]) {
            visited[u] = true;
            w.push_back(weight[u]);
        }
        answer = max(answer, bestSegment(w));
    }

    // 二、圓圈：剩下還沒走過的骨牌一定繞成圈
    for (int s = 1; s <= n; s++) {
        if (visited[s] || nxt[s] == 0) continue;
        vector<long long> w;
        long long total = 0;
        for (int u = s; !visited[u]; u = nxt[u]) {
            visited[u] = true;
            w.push_back(weight[u]);
            total += weight[u];
        }
        // 不跨過接縫的最好一段
        long long best = bestSegment(w);
        // 跨過接縫的一段 = 整圈去掉中間最差的一段。全部都是負數時不能這樣算。
        if (best > 0) best = max(best, total - worstSegment(w));
        answer = max(answer, best);
    }

    cout << answer << "\n";
    return 0;
}
