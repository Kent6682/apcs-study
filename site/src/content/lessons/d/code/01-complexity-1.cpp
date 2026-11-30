#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long a = 0, b = 0, c = 0, d = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) a++;          // 兩層都跑 n 次
    for (int i = 0; i < n; i++)
        for (int j = i; j < n; j++) b++;          // 內層從 i 開始：少了一半
    for (int i = 1; i < n; i *= 2) c++;           // 每次乘以 2
    for (int i = 1; i * i <= n; i++) d++;         // 到根號 n 為止
    cout << a << " " << b << " " << c << " " << d << "\n";
    return 0;
}
