#include <iostream>
using namespace std;

int main() {
    // 12 是 1100，10 是 1010
    cout << (12 & 10) << "\n";      // AND
    cout << (12 | 10) << "\n";      // OR
    cout << (12 ^ 10) << "\n";      // XOR
    cout << (12 << 2) << "\n";      // 左移 2 位
    cout << (12 >> 2) << "\n";      // 右移 2 位
    cout << (~12) << "\n";          // NOT
    return 0;
}
