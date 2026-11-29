#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long last = 1;
    for (int i = 1; i <= n; i++) {
        last = last * 2 % 1000;     // 每乘一次就只留最後三位
    }
    cout << last << "\n";           // 2 的 n 次方的最後三位
    return 0;
}
