#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    int digits = 0, sum = 0;
    long long reversed = 0;
    do {
        int d = n % 10;
        digits++;
        sum += d;
        reversed = reversed * 10 + d;
        n /= 10;
    } while (n > 0);
    cout << digits << " " << sum << " " << reversed << "\n";
    return 0;
}
