#include <iostream>
using namespace std;

int main() {
    // 想算出左轉之後的方向（0 北、1 東、2 南、3 西），面向北時卻算錯了
    int d;
    cin >> d;
    d = (d - 1) % 4;
    cout << d << "\n";
    return 0;
}
