#include <iostream>
using namespace std;

int n, solutions = 0;
long long tries = 0;
bool col[20], diag1[40], diag2[40];        // 每一行、兩種斜線有沒有被佔用

void place(int r) {                        // 在第 r 列放一個皇后
    if (r == n) {
        solutions++;
        return;
    }
    for (int c = 0; c < n; c++) {
        tries++;
        if (col[c] || diag1[r + c] || diag2[r - c + n]) continue;   // 會被攻擊：不用再往下試
        col[c] = diag1[r + c] = diag2[r - c + n] = true;
        place(r + 1);
        col[c] = diag1[r + c] = diag2[r - c + n] = false;
    }
}

int main() {
    cin >> n;
    place(0);
    cout << solutions << " 種放法，試了 " << tries << " 次\n";
    return 0;
}
