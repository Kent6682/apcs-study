#include <bits/stdc++.h>
using namespace std;

// 慢但一定對：枚舉每一段
long long brute(const vector<long long>& a) {
    long long best = LLONG_MIN;
    for (size_t l = 0; l < a.size(); l++) {
        long long sum = 0;
        for (size_t r = l; r < a.size(); r++) {
            sum += a[r];
            best = max(best, sum);
        }
    }
    return best;
}

// 要檢查的快速解（藏了和上面範例同一個錯）
long long fast(const vector<long long>& a) {
    long long best = 0, cur = 0;
    for (long long x : a) {
        cur = max(cur + x, x);
        best = max(best, cur);
    }
    return best;
}

int main() {
    mt19937 rng(1);
    for (int round = 1; round <= 1000; round++) {
        int n = rng() % 6 + 1;
        vector<long long> a(n);
        for (auto& x : a) x = (long long)(rng() % 19) - 9;

        if (brute(a) != fast(a)) {
            cout << "第 " << round << " 輪不一樣\n" << n << '\n';
            for (long long x : a) cout << x << ' ';
            cout << "\nbrute = " << brute(a) << "，fast = " << fast(a) << '\n';
            return 0;
        }
    }
    cout << "1000 輪都一樣\n";
}
