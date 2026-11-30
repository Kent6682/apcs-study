#include <iostream>
using namespace std;

long long gcd(long long a, long long b) {  // 輾轉相除法
    while (b != 0) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

long long lcm(long long a, long long b) {
    return a / gcd(a, b) * b;              // 先除再乘，比較不會溢位
}

int main() {
    long long a, b;
    cin >> a >> b;
    cout << gcd(a, b) << " " << lcm(a, b) << "\n";
    return 0;
}
