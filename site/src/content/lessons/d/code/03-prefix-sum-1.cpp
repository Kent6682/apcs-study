#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, q;
    cin >> n >> q;
    vector<long long> P(n + 1, 0);                 // P[i]：前 i 個數的總和，P[0] = 0
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        P[i] = P[i - 1] + x;
    }
    for (int k = 0; k < q; k++) {
        int l, r;
        cin >> l >> r;                             // 第 l 個到第 r 個（從 1 開始）
        cout << P[r] - P[l - 1] << "\n";
    }
    return 0;
}
