#include <iostream>
using namespace std;

int main() {
    int n, S;
    cin >> n >> S;
    int a[20];
    for (int i = 0; i < n; i++) cin >> a[i];
    int count = 0;
    for (int mask = 0; mask < (1 << n); mask++) {      // 每個 mask 代表一種選法
        int sum = 0;
        for (int i = 0; i < n; i++) {
            if (mask & (1 << i)) sum += a[i];          // 第 i 位是 1：選了第 i 個
        }
        if (sum == S) {
            count++;
            for (int i = 0; i < n; i++) {
                if (mask & (1 << i)) cout << a[i] << " ";
            }
            cout << "\n";
        }
    }
    cout << "共 " << count << " 種\n";
    return 0;
}
