#include <iostream>
using namespace std;

int main() {
    long long n, m, k;
    cin >> n >> m >> k;

    // 爆了 k 次之後還剩 n - k 個人。把「下一個要開始傳的人」當成第 0 個，
    // 幸運者就是這時的第 0 個人。接著一輪一輪倒推回去：
    // 人數是 size 的那一輪，從第 0 個人開始數，第 m 個人（位置 (m - 1) % size）被淘汰，
    // 下一輪的第 0 個人是這一輪的位置 m % size，所以下一輪的位置 p 是這一輪的 (p + m) % size
    long long pos = 0;
    for (long long size = n - k + 1; size <= n; size++) {
        pos = (pos + m) % size;
    }

    cout << pos + 1 << "\n";   // 一開始的位置 0 是 1 號
    return 0;
}
