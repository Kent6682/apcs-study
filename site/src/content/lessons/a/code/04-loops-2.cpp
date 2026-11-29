#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int sum = 0;                     // 總和從 0 開始
    for (int i = 1; i <= n; i++) {   // i 從 1 數到 n
        sum += i;                    // 和 sum = sum + i 一樣
    }
    cout << sum << "\n";
    return 0;
}
