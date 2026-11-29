#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int total = 0, best = 0;
    for (int i = 0; i < n; i++) {    // 跑 n 次，i 依序是 0, 1, ..., n-1
        int x;
        cin >> x;                    // 每一輪讀一個數
        total += x;
        if (i == 0 || x > best) {    // 第一個數，或是比目前最大的還大
            best = x;
        }
    }
    cout << "總和 " << total << "\n";
    cout << "最大 " << best << "\n";
    return 0;
}
