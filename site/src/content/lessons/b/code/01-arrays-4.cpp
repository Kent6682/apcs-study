#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int a[1000];
    for (int i = 0; i < n; i++) cin >> a[i];

    int run = 1, longest = 1;              // run：到第 i 天為止，已經連續上升幾天
    for (int i = 1; i < n; i++) {          // 從 1 開始，才有 a[i - 1] 可以比
        if (a[i] > a[i - 1]) run++;
        else run = 1;
        if (run > longest) longest = run;
    }
    cout << longest << "\n";
    return 0;
}
