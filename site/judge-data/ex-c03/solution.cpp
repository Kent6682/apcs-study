#include <iostream>
#include <vector>
#include <stack>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n);
    for (int& x : t) cin >> x;
    stack<int> st;
    long long total = 0;
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && t[st.top()] <= t[i]) st.pop();
        if (!st.empty()) total += st.top() - i;
        st.push(i);
    }
    cout << total << "\n";
    return 0;
}
