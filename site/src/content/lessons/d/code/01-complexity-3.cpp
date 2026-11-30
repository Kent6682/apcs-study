#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    long long cur = 0, best = a[0];
    for (int i = 0; i < n; i++) {
        cur = max(a[i], cur + a[i]);        // 接在前面那段後面，或是從自己重新開始
        best = max(best, cur);
        cout << "第 " << i + 1 << " 個（" << a[i] << "）：以它結尾最大 " << cur << "，目前最大 " << best << "\n";
    }
    return 0;
}
