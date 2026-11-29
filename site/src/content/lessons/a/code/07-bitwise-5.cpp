#include <iostream>
using namespace std;

int main() {
    int x;
    cin >> x;
    if (x & 1 == 0) cout << "偶數" << "\n";     // 想判斷偶數，結果不對
    else cout << "奇數" << "\n";
    cout << (2 ^ 3) << "\n";                     // 想算 2 的 3 次方，結果不對
    return 0;
}
