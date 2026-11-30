#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, q;
    cin >> n >> q;
    vector<long long> D(n + 2, 0);                 // 差分：D[i] 是第 i 天比前一天多多少
    for (int k = 0; k < q; k++) {
        int l, r;
        long long v;
        cin >> l >> r >> v;                        // 第 l 天到第 r 天，每天都加 v
        D[l] += v;                                 // 從第 l 天開始多 v
        D[r + 1] -= v;                             // 從第 r + 1 天開始又少回來
    }
    long long cur = 0;
    for (int i = 1; i <= n; i++) {
        cur += D[i];                               // 前綴和還原每一天的值
        cout << cur << " ";
    }
    cout << "\n";
    return 0;
}
