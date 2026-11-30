#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int n, k;
vector<long long> w;

int trucksNeeded(long long cap) {          // 容量是 cap 時，照順序裝要幾台車
    int trucks = 1;
    long long load = 0;
    for (long long x : w) {
        if (load + x > cap) {              // 這台裝不下了：換下一台
            trucks++;
            load = 0;
        }
        load += x;
    }
    return trucks;
}

int main() {
    cin >> n >> k;
    w.resize(n);
    long long lo = 0, hi = 0;
    for (long long& x : w) {
        cin >> x;
        lo = max(lo, x);                   // 容量至少要裝得下最重的那一件
        hi += x;                           // 容量是總重時，一台就夠
    }
    while (lo < hi) {                      // 找最小的、k 台車就夠用的容量
        long long mid = (lo + hi) / 2;
        if (trucksNeeded(mid) <= k) hi = mid;
        else lo = mid + 1;
    }
    cout << lo << "\n";
    return 0;
}
