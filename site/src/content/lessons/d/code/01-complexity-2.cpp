#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) a[i] = (i * 37 % 101) - 50;     // 用公式產生一串有正有負的數

    long long ops = 0, best = a[0];
    for (int i = 0; i < n; i++)                                  // O(n³)：每一段都從頭加
        for (int j = i; j < n; j++) {
            long long s = 0;
            for (int k = i; k <= j; k++) { s += a[k]; ops++; }
            best = max(best, s);
        }
    cout << "O(n³)：答案 " << best << "，加了 " << ops << " 次\n";

    ops = 0;
    best = a[0];
    for (int i = 0; i < n; i++) {                                // O(n²)：j 往右時接著加
        long long s = 0;
        for (int j = i; j < n; j++) { s += a[j]; ops++; best = max(best, s); }
    }
    cout << "O(n²)：答案 " << best << "，加了 " << ops << " 次\n";

    ops = 0;
    best = a[0];
    long long cur = 0;
    for (int i = 0; i < n; i++) {                                // O(n)：只記「以 i 結尾的最大和」
        cur = max(a[i], cur + a[i]);
        ops++;
        best = max(best, cur);
    }
    cout << "O(n)：答案 " << best << "，加了 " << ops << " 次\n";
    return 0;
}
