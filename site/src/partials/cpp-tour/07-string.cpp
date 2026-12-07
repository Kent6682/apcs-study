#include <bits/stdc++.h>
using namespace std;

int main() {
    string s = "apcs2027";
    cout << s.size() << ' ' << s[0] << '\n';
    char c = s[1];                        // 一個字元用單引號：'p'
    cout << char(c - 'a' + 'A') << '\n';  // 小寫換大寫
    cout << s[4] - '0' << '\n';           // 數字字元換成數字
    cout << s.substr(4, 2) << '\n';       // 從第 4 個開始取 2 個字元
    s += '!';
    cout << s << '\n';
}
