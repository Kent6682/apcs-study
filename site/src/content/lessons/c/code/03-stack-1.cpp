#include <iostream>
#include <stack>
using namespace std;

int main() {
    stack<int> st;
    for (int i = 1; i <= 5; i++) {
        st.push(i);                            // 放到最上面
    }
    cout << "最上面是 " << st.top() << "，共 " << st.size() << " 個\n";
    while (!st.empty()) {                      // 還有東西就繼續拿
        cout << st.top() << " ";               // 看最上面的
        st.pop();                              // 拿掉最上面的
    }
    cout << "\n";
    return 0;
}
