#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    // pre[i]：前 i 個數的總和，pre[0] = 0
    vector<long long> pre(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long w;
        cin >> w;
        pre[i] = pre[i - 1] + w;
    }

    while (m--) {
        int l, r;
        long long a, b;
        cin >> l >> r >> a >> b;
        long long total = pre[r] - pre[l - 1];

        // 找最小的 k，讓 S(l, k) / total >= a / (a + b)。
        // 兩邊同乘分母，改成整數比較：S(l, k) * (a + b) >= a * total
        // k 越大左邊越大，所以可以二分搜。
        int lo = l, hi = r;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if ((pre[mid] - pre[l - 1]) * (a + b) >= a * total) hi = mid;
            else lo = mid + 1;
        }
        cout << lo << "\n";
    }
    return 0;
}
