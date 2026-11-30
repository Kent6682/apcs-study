#include <iostream>
#include <stack>
#include <string>
using namespace std;

bool balanced(const string& s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') {
            st.push(c);                                    // 左括號：先放著，等右括號來配
        } else {
            if (st.empty()) return false;                  // 右括號多出來了
            char open = st.top();
            st.pop();
            if (c == ')' && open != '(') return false;     // 種類對不上
            if (c == ']' && open != '[') return false;
            if (c == '}' && open != '{') return false;
        }
    }
    return st.empty();                                     // 左括號都要配完
}

int main() {
    string s;
    while (cin >> s) {
        cout << s << " " << (balanced(s) ? "yes" : "no") << "\n";
    }
    return 0;
}
