#include <bits/stdc++.h>
using namespace std;

int main() {
    int a = 100000;
    long long b = 100000;
    cout << a * a << '\n';       // int 裝不下 10 的 10 次方
    cout << b * b << '\n';       // long long 裝得下
    cout << 1LL * a * a << '\n'; // 先變成 long long 再乘

    double d = 7 / 2;            // 兩個整數相除先得到 3，才放進 double
    cout << d << ' ' << 7 / 2.0 << '\n';
}
