#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    // 把一圈房間接成兩圈長，這樣繞過尾巴回到開頭的走法也是連續的一段
    // pre[i]：這條兩圈長的路上，前 i 個房間的點數總和
    vector<long long> pre(2 * n + 1, 0);
    vector<long long> p(n);
    for (int i = 0; i < n; i++) cin >> p[i];
    for (int i = 0; i < 2 * n; i++) pre[i + 1] = pre[i] + p[i % n];

    int at = 0;   // 目前所在的房間
    for (int k = 0; k < m; k++) {
        long long q;
        cin >> q;
        // 從房間 at 出發，要找最小的 t，讓 at 到 t 的點數總和 >= q，
        // 也就是 pre[t + 1] >= pre[at] + q
        long long target = pre[at] + q;
        int idx = (int)(lower_bound(pre.begin() + at + 1, pre.end(), target) - pre.begin());
        // idx 是 t + 1（在兩圈長的路上），下一次就從這個房間出發
        at = idx % n;
    }

    cout << at << "\n";
    return 0;
}
