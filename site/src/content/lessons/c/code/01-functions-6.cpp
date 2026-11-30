#include <iostream>
using namespace std;

void mySwap(int a, int b) {                // 想交換兩個變數，結果沒有換
    int t = a;
    a = b;
    b = t;
}

int main() {
    int x = 1, y = 2;
    mySwap(x, y);
    cout << x << " " << y << "\n";
    return 0;
}
