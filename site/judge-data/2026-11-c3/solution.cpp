#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long t;
    int m, q;
    cin >> t >> m >> q;

    // 從 t 倒著推：哪些數做一次操作會變成 y？
    //   偶數 2y：除以 2 就是 y。
    //   奇數 x：(3x + 1) / 2 = y，也就是 x = (2y - 1) / 3，要能整除才存在。
    vector<long long> all = {t};   // 所有可行的數
    vector<long long> cur = {t};   // 剛好倒推了目前這麼多步的數
    for (int step = 0; step < m; step++) {
        vector<long long> next;
        for (long long y : cur) {
            next.push_back(2 * y);
            if ((2 * y - 1) % 3 == 0) next.push_back((2 * y - 1) / 3);
        }
        sort(next.begin(), next.end());
        next.erase(unique(next.begin(), next.end()), next.end());
        all.insert(all.end(), next.begin(), next.end());
        cur = next;
    }
    sort(all.begin(), all.end());
    all.erase(unique(all.begin(), all.end()), all.end());

    for (int i = 0; i < q; i++) {
        long long a;
        cin >> a;
        // 第一個 >= a 的可行數，和它前面那一個，其中一個就是最近的
        auto it = lower_bound(all.begin(), all.end(), a);
        long long best = -1;
        if (it != all.end()) best = *it - a;
        if (it != all.begin()) {
            long long d = a - *(it - 1);
            if (best < 0 || d < best) best = d;
        }
        cout << best << "\n";
    }
    return 0;
}
