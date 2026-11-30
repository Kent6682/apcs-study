#include <iostream>
using namespace std;

long long power(long long a, long long b, long long m) {   // a 的 b 次方，除以 m 的餘數
    if (b == 0) return 1 % m;
    long long half = power(a, b / 2, m);                    // 分：先算 b / 2 次方
    long long res = half * half % m;                        // 合：自己乘自己
    if (b % 2 == 1) res = res * (a % m) % m;                // b 是奇數，再多乘一個 a
    return res;
}

int main() {
    long long a, b, m;
    while (cin >> a >> b >> m) {
        cout << power(a, b, m) << "\n";
    }
    return 0;
}
