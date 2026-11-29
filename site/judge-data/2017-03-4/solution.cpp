#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int n, k;
vector<long long> p;

// 直徑是 d 的時候，k 個基地台夠不夠
bool enough(long long d) {
    int used = 0;
    int i = 0;
    while (i < n) {
        used++;                            // 新的基地台從還沒被服務的最左邊那一點開始蓋
        long long reach = p[i] + d;
        while (i < n && p[i] <= reach) i++;
    }
    return used <= k;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cin >> n >> k;
    p.resize(n);
    for (auto& v : p) cin >> v;
    sort(p.begin(), p.end());

    long long lo = 1, hi = p[n - 1] - p[0];   // 答案在 [lo, hi]；hi 一定夠
    if (hi < 1) hi = 1;
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (enough(mid)) hi = mid;
        else lo = mid + 1;
    }

    cout << lo << "\n";
    return 0;
}
