#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    // 想把 5 個數全部排好，最後一個卻沒有排到
    int n = 5;
    int a[5] = {4, 2, 5, 3, 1};
    sort(a, a + n - 1);
    for (int i = 0; i < n; i++) cout << a[i] << " ";
    cout << "\n";
    return 0;
}
