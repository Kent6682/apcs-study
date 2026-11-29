#include <iostream>
using namespace std;

int main() {
    int a, b, n;
    cin >> a >> b >> n;

    int cycle = a + b;   // 綠燈加紅燈是一輪
    int total = 0;
    for (int i = 0; i < n; i++) {
        int t;
        cin >> t;
        int r = t % cycle;            // 到達時，這一輪已經過了幾秒
        // 前 a 秒（r = 0 到 a - 1）是綠燈，之後是紅燈。
        // 紅燈要等到這一輪結束，還剩 cycle - r 秒。
        if (r >= a) total += cycle - r;
    }

    cout << total << "\n";
    return 0;
}
