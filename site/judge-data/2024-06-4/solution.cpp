#include <algorithm>
#include <iostream>
#include <map>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    // 一個數是奇數算 +1，偶數算 -1。一堆數的奇偶個數相同，就是加起來等於 0。
    auto sign = [](int v) { return v % 2 == 1 ? 1 : -1; };

    // 後綴：從第 j 個拿到最後。sufSum[j] 是總和，sufBal[j] 是奇偶的差。j = n 代表後面都不拿。
    vector<long long> sufSum(n + 1, 0);
    vector<int> sufBal(n + 1, 0);
    for (int j = n - 1; j >= 0; j--) {
        sufSum[j] = sufSum[j + 1] + a[j];
        sufBal[j] = sufBal[j + 1] + sign(a[j]);
    }

    // 把奇偶差相同的後綴放在一起，裡面的 j 由小到大，總和就由大到小
    map<int, vector<int>> byBal;
    for (int j = 0; j <= n; j++) byBal[sufBal[j]].push_back(j);

    long long best = 0;   // 什麼都不拿也符合條件
    long long preSum = 0;
    int preBal = 0;
    for (int i = 0; i <= n; i++) {       // 前面拿 i 個
        if (i > 0) {
            preSum += a[i - 1];
            preBal += sign(a[i - 1]);
        }
        if (preSum > k) break;           // 前面拿更多只會更大

        // 後面要拿的那一段，奇偶差必須是 -preBal，而且不能和前面重疊（j >= i），
        // 總和不能超過 k - preSum。j 越大總和越小，所以符合的 j 是清單的後半段，
        // 其中最小的 j 總和最大。
        auto it = byBal.find(-preBal);
        if (it == byBal.end()) continue;
        const vector<int>& list = it->second;
        long long room = k - preSum;
        int lo = 0, hi = list.size();    // 找第一個符合條件的位置
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            int j = list[mid];
            if (j >= i && sufSum[j] <= room) hi = mid;
            else lo = mid + 1;
        }
        if (lo < (int)list.size()) best = max(best, preSum + sufSum[list[lo]]);
    }

    cout << best << "\n";
    return 0;
}
