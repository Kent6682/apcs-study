#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> a(n + 1), pre(n + 1, 0);   // pre[i]：前 i 個數的總和
    for (int i = 1; i <= n; i++) {
        cin >> a[i];
        pre[i] = pre[i - 1] + a[i];
    }

    // 把位置照號碼由小到大排好。區間只會越縮越小，
    // 所以「區間裡最小的號碼」可以從這個順序裡一路往後找，不用回頭
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i + 1;
    sort(order.begin(), order.end(), [&](int x, int y) { return a[x] < a[y]; });

    int lo = 1, hi = n;
    int next = 0;   // order 裡下一個要看的
    while (lo < hi) {
        // 跳過已經不在區間裡的位置，停下來的就是區間裡最小的號碼
        while (order[next] < lo || order[next] > hi) next++;
        int m = order[next];

        long long leftSum = pre[m - 1] - pre[lo - 1];
        long long rightSum = pre[hi] - pre[m];
        if (leftSum > rightSum) hi = m - 1;
        else lo = m + 1;   // 一樣大的時候選右邊
    }

    cout << a[lo] << "\n";
    return 0;
}
