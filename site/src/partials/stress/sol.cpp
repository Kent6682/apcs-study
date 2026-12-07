#include <bits/stdc++.h>
using namespace std;

// 最大連續和：O(n)。這份解藏了一個錯，用對拍把它找出來
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long best = 0, cur = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        cur = max(cur + x, x);
        best = max(best, cur);
    }
    cout << best << '\n';
}
