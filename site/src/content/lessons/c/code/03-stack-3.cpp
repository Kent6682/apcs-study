#include <iostream>
#include <stack>
#include <string>
using namespace std;

int main() {
    stack<long long> st;
    string t;
    while (cin >> t) {                             // 一次讀一個數字或運算符號
        if (t == "+" || t == "-" || t == "*") {
            long long b = st.top();                // 先拿出來的是右邊的數
            st.pop();
            long long a = st.top();
            st.pop();
            if (t == "+") st.push(a + b);
            else if (t == "-") st.push(a - b);
            else st.push(a * b);
        } else {
            st.push(stoll(t));                     // 數字：放上去
        }
    }
    cout << st.top() << "\n";
    return 0;
}
