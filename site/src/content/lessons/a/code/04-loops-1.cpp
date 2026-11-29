#include <iostream>
using namespace std;

int main() {
    int n = 5;
    while (n > 0) {          // n 大於 0 就一直做
        cout << n << "\n";
        n = n - 1;           // 讓 n 一次少 1，條件終究會不成立
    }
    cout << "發射！" << "\n";
    return 0;
}
