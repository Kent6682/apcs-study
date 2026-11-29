#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            if (j > 1) cout << " ";        // 第一個數字前面不印空格
            cout << i * j;
        }
        cout << "\n";
    }
    return 0;
}
