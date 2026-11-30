#include <iostream>
using namespace std;

int counter = 0;                           // 全域變數：每個函式都看得到，一開始是 0

void hit() {
    counter++;
    int local = 100;                       // 區域變數：只在 hit 裡面有效，每次呼叫都重新建立
    local++;
}

int main() {
    for (int i = 0; i < 3; i++) hit();
    cout << counter << "\n";
    // cout << local;                      // 編譯錯誤：main 看不到 hit 裡的 local
    return 0;
}
