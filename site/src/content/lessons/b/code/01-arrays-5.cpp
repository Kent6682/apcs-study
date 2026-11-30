#include <iostream>
using namespace std;

int a[100];                                // 開在 main 外面：一開始全部是 0

int main() {
    // 想把讀進來的數原樣印出來，結果多了一個 0，最後一個數不見了
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) cin >> a[i];           // 存在 a[1] 到 a[n]
    for (int i = 0; i < n; i++) cout << a[i] << " ";    // 卻印出 a[0] 到 a[n - 1]
    cout << "\n";
    return 0;
}
