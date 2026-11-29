#include <iostream>
using namespace std;

int main() {
    int r, c;
    cin >> r >> c;
    for (int i = 1; i <= r; i++) {         // 外層：第 i 列
        for (int j = 1; j <= c; j++) {     // 內層：這一列的第 j 個
            cout << "*";
        }
        cout << "\n";                      // 一列印完才換行
    }
    return 0;
}
