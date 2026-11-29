#include <iostream>
#include <vector>
using namespace std;

int n, K;
vector<long long> p;
vector<long long> sumP;    // sumP[i] = p[1] + ... + p[i]
vector<long long> sumIP;   // sumIP[i] = 1*p[1] + 2*p[2] + ... + i*p[i]

// 切 [s, t] 這一段，這一刀是第 level 層；回傳這一段裡所有切點的 p 值總和
long long cut(int s, int t, int level) {
    if (t - s + 1 < 3 || level > K) return 0;

    long long P = sumP[t] - sumP[s - 1];      // 這一段的 p 總和
    long long W = sumIP[t] - sumIP[s - 1];    // 這一段的 i * p[i] 總和
    int best = s + 1;
    long long bestCost = -1;
    for (int m = s + 1; m <= t - 1; m++) {
        long long cost = W - m * P;           // 等於 p[i] * (i - m) 的總和
        if (cost < 0) cost = -cost;
        if (bestCost == -1 || cost < bestCost) {   // 一樣小的時候留下編號小的
            bestCost = cost;
            best = m;
        }
    }
    return p[best] + cut(s, best - 1, level + 1) + cut(best + 1, t, level + 1);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cin >> n >> K;
    p.assign(n + 1, 0);
    sumP.assign(n + 1, 0);
    sumIP.assign(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        cin >> p[i];
        sumP[i] = sumP[i - 1] + p[i];
        sumIP[i] = sumIP[i - 1] + p[i] * i;
    }

    cout << cut(1, n, 1) << "\n";
    return 0;
}
