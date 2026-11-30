#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int a[100];                            // 100 個 int 排成一排：a[0] 到 a[99]
    for (int i = 0; i < n; i++) {
        cin >> a[i];                       // 第 i 個數存進 a[i]
    }
    for (int i = n - 1; i >= 0; i--) {     // 從最後一個印回來
        cout << a[i];
        if (i > 0) cout << " ";
    }
    cout << "\n";
    return 0;
}
