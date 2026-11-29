#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<pair<long long, long long>> p(n);   // (水平位置, 高度)
    for (int i = 0; i < n; i++) cin >> p[i].first;
    for (int i = 0; i < n; i++) cin >> p[i].second;
    sort(p.begin(), p.end());                  // 依水平位置由小到大

    // cost[j]：從第 j 個觀景點走到第 j + 1 個要花的體力
    vector<long long> cost(n - 1);
    long long sum = 0;
    for (int j = 0; j + 1 < n; j++) {
        cost[j] = (p[j + 1].first - p[j].first) + max(0LL, 2 * (p[j + 1].second - p[j].second));
        sum += cost[j];
    }

    // 如果規定每條步道的難度都不能超過 limit，最少要切成幾條？
    // 從左邊開始盡量往右延伸，放不下才切開。
    auto need = [&](long long limit) {
        int parts = 1;
        long long cur = 0;
        for (int j = 0; j + 1 < n; j++) {
            if (cur + cost[j] > limit) {
                parts++;      // 在第 j 和第 j + 1 個觀景點之間切開，這一段不用走
                cur = 0;
            } else {
                cur += cost[j];
            }
        }
        return parts;
    };

    // limit 越大需要的條數越少，所以可以二分搜最小的 limit
    long long lo = 0, hi = sum;
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (need(mid) <= k) hi = mid;
        else lo = mid + 1;
    }
    cout << lo << "\n";
    return 0;
}
