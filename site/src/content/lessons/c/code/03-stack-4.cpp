#include <iostream>
#include <vector>
#include <stack>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n), ans(n);
    for (int& x : a) cin >> x;
    stack<int> st;                                 // 放右邊「還可能是答案」的位置
    for (int i = n - 1; i >= 0; i--) {             // 從右往左
        while (!st.empty() && a[st.top()] <= a[i]) {
            st.pop();                              // 不比 a[i] 大的，以後都不會是答案
        }
        ans[i] = st.empty() ? -1 : a[st.top()];
        st.push(i);
    }
    for (int x : ans) cout << x << " ";
    cout << "\n";
    return 0;
}
