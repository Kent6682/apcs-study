#include <iostream>
using namespace std;

int main() {
    cout << 7 / 2 << "\n";
    cout << -7 / 2 << "\n";      // 小數部分直接丟掉
    cout << 7 % 3 << "\n";
    cout << -7 % 3 << "\n";      // 餘數的正負號跟著被除數
    cout << 7 % -3 << "\n";
    return 0;
}
