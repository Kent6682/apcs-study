#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    int sum = a + b + c;
    cout << sum / 3 << "\n";                                 // 整數除法：小數不見了
    cout << sum / 3.0 << "\n";                               // 有一邊是小數，結果就是小數
    cout << fixed << setprecision(2) << sum / 3.0 << "\n";   // 印到小數點後 2 位
    return 0;
}
