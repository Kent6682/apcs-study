#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<int> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];
    sort(t.begin(), t.end());

    // 反過來算：不是問「每一團能看幾場」，而是問「每一場表演有幾團看得到」。
    long long total = 0;
    for (int j = 0; j < m; j++) {
        int s, e;
        cin >> s >> e;
        // 排序後，抵達日期在 s 到 e 之間的旅行團是連續的一段
        auto first = lower_bound(t.begin(), t.end(), s);   // 第一個 >= s 的位置
        auto last = upper_bound(t.begin(), t.end(), e);    // 第一個 > e 的位置
        total += last - first;
    }
    cout << total << "\n";
    return 0;
}
