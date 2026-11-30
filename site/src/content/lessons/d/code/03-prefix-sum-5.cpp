#include <iostream>
#include <vector>
using namespace std;

int main() {
    // 想算第 2 個到第 4 個的總和 1 + 4 + 1 = 6，結果印出 5
    int n, q;
    cin >> n >> q;
    vector<long long> P(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        P[i] = P[i - 1] + x;
    }
    for (int k = 0; k < q; k++) {
        int l, r;
        cin >> l >> r;
        cout << P[r] - P[l] << "\n";
    }
    return 0;
}
