#include <iostream>
#include <string>
using namespace std;

int main() {
    string a = "apple", b = "apply", c = "app", d = "Zoo";
    cout << (a < b) << (c < a) << (d < a) << "\n";   // 照字典順序比，成立印 1
    string x = "10", y = "9";
    cout << (x < y) << "\n";                         // 逐字比較：'1' 比 '9' 小
    cout << (stoi(x) < stoi(y)) << "\n";             // 換成整數再比
    cout << to_string(123) + "4" << "\n";            // 整數換成字串再接起來
    return 0;
}
