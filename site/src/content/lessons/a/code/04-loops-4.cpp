#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 20; i++) {
        if (i % 3 != 0) continue;    // 不是 3 的倍數：跳過這一輪剩下的部分
        cout << i << "\n";
        if (i % 4 == 0) break;       // 也是 4 的倍數：整個迴圈結束
    }
    cout << "結束" << "\n";
    return 0;
}
