#include <iostream>
using namespace std;

int main() {
    int a;
    cin >> a;
    long long x = a * a;          // 先用 int 算 a * a，已經溢位了，才放進 long long
    long long y = 1LL * a * a;    // 先變成 long long 再乘
    long long b = a;
    long long z = b * b;          // b 本身就是 long long
    cout << x << "\n" << y << "\n" << z << "\n";
    return 0;
}
