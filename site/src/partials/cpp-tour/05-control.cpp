#include <bits/stdc++.h>
using namespace std;

int main() {
    for (int i = 1; i <= 10; i++) { // Python：for i in range(1, 11)
        if (i % 2 == 0) continue;
        if (i > 7) break;
        cout << i << ' ';
    }
    cout << '\n';

    int x = 50;
    if (1 < x && x < 10) cout << "A\n"; // 正確的寫法
    if (1 < x < 10) cout << "B\n";      // 會印出來：先算 1 < x 得到 1，再算 1 < 10

    int k = 0;
    while (k * k < 50) k++;
    cout << k << '\n';
}
