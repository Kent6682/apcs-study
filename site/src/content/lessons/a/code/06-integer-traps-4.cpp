#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int digits = 0, sum = 0, reversed = 0;
    while (n > 0) {
        int d = n % 10;                  // 取出個位數
        digits++;
        sum += d;
        reversed = reversed * 10 + d;    // 接在倒過來的數後面
        n /= 10;                         // 去掉個位數
    }
    cout << digits << " " << sum << " " << reversed << "\n";
    return 0;
}
