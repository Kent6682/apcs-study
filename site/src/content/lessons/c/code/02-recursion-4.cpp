#include <iostream>
using namespace std;

int n;
int perm[10];
bool used[10];

void go(int k) {                       // 決定第 k 個位置放哪個數
    if (k == n) {                      // n 個位置都放好了：印出來
        for (int i = 0; i < n; i++) cout << perm[i] << " ";
        cout << "\n";
        return;
    }
    for (int x = 1; x <= n; x++) {
        if (used[x]) continue;         // 用過的數不能再用
        used[x] = true;                // 選擇 x
        perm[k] = x;
        go(k + 1);                     // 往下一層，決定下一個位置
        used[x] = false;               // 還原，讓後面的選法還能用 x
    }
}

int main() {
    cin >> n;
    go(0);
    return 0;
}
