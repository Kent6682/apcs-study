#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> L(n);
    long long longest = 0;
    for (auto& x : L) {
        cin >> x;
        longest = max(longest, x);
    }
    auto pieces = [&](long long len) {
        long long total = 0;
        for (long long x : L) total += x / len;
        return total;
    };
    long long lo = 0, hi = longest;            // the last length that still gives k pieces; 0 means none does
    while (lo < hi) {
        long long mid = (lo + hi + 1) / 2;
        if (pieces(mid) >= k) lo = mid;
        else hi = mid - 1;
    }
    cout << lo << "\n";
    return 0;
}
