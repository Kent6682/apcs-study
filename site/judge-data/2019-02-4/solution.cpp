#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> h(n), p(n);
    for (auto& v : h) cin >> v;
    for (auto& v : p) cin >> v;

    // st：前面的人裡「可能擋住後面某個人」的那些，存編號。
    // 由下到上編號越來越大、身高越來越矮。
    vector<int> st;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long eye = h[i] + p[i];
        // 在 st 裡找最靠上面（最近）的、身高大於 eye 的人。
        // 身高由下到上遞減，所以「大於 eye」的是最下面的一段，用二分搜找這一段有幾個。
        int lo = 0, hi = (int)st.size();     // 答案在 [lo, hi]
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (h[st[mid]] > eye) lo = mid + 1;
            else hi = mid;
        }
        // 現在 lo = st 裡身高大於 eye 的人數；最近的那一個是 st[lo - 1]
        if (lo == 0) total += i;                    // 沒有人擋，前面 i 個人都看得到
        else total += i - st[lo - 1] - 1;           // 看得到擋住的人和自己之間的人

        // 把自己放進去之前，先拿掉不比自己高的人：他們比較遠，又不比自己高，
        // 之後不可能是「最近的擋住視線的人」
        while (!st.empty() && h[st.back()] <= h[i]) st.pop_back();
        st.push_back(i);
    }

    cout << total << "\n";
    return 0;
}
