#include <iostream>
using namespace std;

long long fact(int n) {
    if (n == 0) return 0;              // 想算 n!，結果不管 n 是多少都印出 0
    return n * fact(n - 1);
}

int main() {
    int n;
    cin >> n;
    cout << fact(n) << "\n";
    return 0;
}
