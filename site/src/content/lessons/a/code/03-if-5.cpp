#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    // 寫法一：兩個獨立的 if，兩個都會檢查
    if (n % 2 == 0) cout << "A: 2 的倍數" << "\n";
    if (n % 3 == 0) cout << "A: 3 的倍數" << "\n";

    // 寫法二：else if，前面成立了後面就不檢查
    if (n % 2 == 0) cout << "B: 2 的倍數" << "\n";
    else if (n % 3 == 0) cout << "B: 3 的倍數" << "\n";
    return 0;
}
