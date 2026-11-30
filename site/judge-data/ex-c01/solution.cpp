#include <iostream>
#include <cmath>
using namespace std;

bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

bool isSquare(long long n) {
    long long r = (long long)sqrt((double)n);
    for (long long x = r - 1; x <= r + 1; x++) {
        if (x >= 0 && x * x == n) return true;
    }
    return false;
}

int main() {
    int q;
    cin >> q;
    for (int i = 0; i < q; i++) {
        long long n;
        cin >> n;
        if (isPrime(n)) cout << "prime\n";
        else if (isSquare(n)) cout << "square\n";
        else cout << "other\n";
    }
    return 0;
}
