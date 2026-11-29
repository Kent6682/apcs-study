#include <iostream>
using namespace std;

int main() {
    int x;
    cin >> x;
    for (int k = 7; k >= 0; k--) {          // 從第 7 位印到第 0 位
        cout << ((x >> k) & 1);             // 第 k 位是 0 還是 1
    }
    cout << "\n";
    cout << (x & 1) << "\n";                // 最右邊一位：1 代表奇數
    cout << (x | (1 << 1)) << "\n";         // 把第 1 位設成 1
    cout << (x & ~(1 << 0)) << "\n";        // 把第 0 位設成 0
    cout << (x ^ (1 << 3)) << "\n";         // 把第 3 位反過來
    cout << __builtin_popcount(x) << "\n";  // 有幾個 1
    return 0;
}
