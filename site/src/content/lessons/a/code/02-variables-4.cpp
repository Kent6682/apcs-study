#include <iostream>
using namespace std;

int main() {
    int a = 100000;
    cout << a * a << "\n";        // 100 億，超過 int 的範圍

    long long b = 100000;
    cout << b * b << "\n";        // 用 long long 就正確
    return 0;
}
