#include <iostream>
using namespace std;

int main() {
    char x, y, z;
    cin >> x >> y >> z;
    cout << x - 'a' << "\n";                   // x 是第幾個字母（從 0 開始數）
    cout << (char)(x - 'a' + 'A') << "\n";     // 換成大寫
    cout << y - '0' << "\n";                   // 數字字元換成整數
    cout << (y - '0') * 3 << "\n";
    cout << (char)(z + 1) << "\n";             // 下一個字母
    return 0;
}
