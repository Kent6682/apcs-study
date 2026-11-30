#include <iostream>
#include <stack>
#include <string>
using namespace std;

bool balanced(const string& s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(') {
            st.push(c);
        } else {
            if (st.empty()) return false;
            st.pop();
        }
    }
    return true;                                   // 少了一個檢查，"((" 也被當成配對成功
}

int main() {
    string s;
    while (cin >> s) {
        cout << s << " " << (balanced(s) ? "yes" : "no") << "\n";
    }
    return 0;
}
