#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "APCS";
    cout << s << " 有 " << s.size() << " 個字元\n";
    cout << s[0] << " " << s[s.size() - 1] << "\n";   // 第一個和最後一個字元
    s[1] = 'p';                                       // 可以直接改其中一個字元
    s += "-2026";                                     // 接在後面
    cout << s << "\n";
    for (int i = 0; i < (int)s.size(); i++) {         // 一個一個字元走訪
        cout << s[i] << " ";
    }
    cout << "\n";
    return 0;
}
