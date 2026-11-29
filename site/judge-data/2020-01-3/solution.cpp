#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long L;
    cin >> n >> L;
    vector<long long> c(n), h(n);
    for (auto& v : c) cin >> v;
    for (auto& v : h) cin >> v;

    vector<int> st;          // 目前還留著的樹（存編號），由左到右
    int cut = 0;
    long long tallest = 0;
    for (int i = 0; i < n; i++) {
        st.push_back(i);
        // 第 i 棵右邊的樹都還沒處理，全都還在，所以右邊最近的是第 i + 1 棵
        long long right = (i + 1 < n) ? c[i + 1] : L;
        while (!st.empty()) {
            int k = st.back();
            long long left = (st.size() >= 2) ? c[st[st.size() - 2]] : 0;
            if (c[k] - h[k] >= left || c[k] + h[k] <= right) {
                st.pop_back();                 // 砍掉，再回頭看它左邊那一棵
                cut++;
                tallest = max(tallest, h[k]);
            } else {
                break;
            }
        }
    }

    cout << cut << "\n" << tallest << "\n";
    return 0;
}
