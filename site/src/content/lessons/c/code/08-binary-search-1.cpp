#include <iostream>
#include <vector>
using namespace std;

// a 已經由小到大排好。回傳第一個 >= x 的位置；全部都比 x 小時回傳 a.size()
int firstAtLeast(const vector<int>& a, int x) {
    int lo = 0, hi = a.size();             // 答案一定在 lo 到 hi 之間
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] >= x) hi = mid;         // mid 符合：答案是 mid，或在它左邊
        else lo = mid + 1;                 // mid 不符合：答案在它右邊
    }
    return lo;
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    int q;
    cin >> q;
    for (int i = 0; i < q; i++) {
        int x;
        cin >> x;
        int p = firstAtLeast(a, x);
        cout << x << "：位置 " << p;
        if (p < n && a[p] == x) cout << "，找到了";
        cout << "\n";
    }
    return 0;
}
