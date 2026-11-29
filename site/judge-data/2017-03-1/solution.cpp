#include <iostream>
#include <string>
using namespace std;

int main() {
    string x;       // 最多 1000 位數，放不進整數，當成字串讀
    cin >> x;

    int a = 0, b = 0;
    for (int i = 0; i < (int)x.size(); i++) {
        int digit = x[i] - '0';
        if (i % 2 == 0) a += digit;   // 一個位置隔一個位置，輪流加到 a 和 b
        else b += digit;
    }

    int diff = a - b;
    if (diff < 0) diff = -diff;
    cout << diff << "\n";
    return 0;
}
