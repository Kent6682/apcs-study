#include <iostream>
using namespace std;

long long calls = 0;

long long slow(int n) {
    calls++;
    if (n <= 1) return n;
    return slow(n - 1) + slow(n - 2);
}

long long memo[100];
bool known[100];

long long fast(int n) {
    calls++;
    if (n <= 1) return n;
    if (known[n]) return memo[n];            // 算過了，直接拿答案
    known[n] = true;
    memo[n] = fast(n - 1) + fast(n - 2);     // 第一次算，記下來
    return memo[n];
}

int main() {
    int n;
    cin >> n;
    long long a = slow(n);
    cout << a << "，呼叫了 " << calls << " 次\n";
    calls = 0;
    long long b = fast(n);
    cout << b << "，呼叫了 " << calls << " 次\n";
    return 0;
}
