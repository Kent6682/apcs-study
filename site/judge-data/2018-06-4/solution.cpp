#include <iostream>
#include <vector>
using namespace std;

vector<int> a, tmp;

// 把 a[lo..hi-1] 排好，回傳這一段裡面有幾對反序
long long sortCount(int lo, int hi) {
    if (hi - lo <= 1) return 0;
    int mid = (lo + hi) / 2;
    long long count = sortCount(lo, mid) + sortCount(mid, hi);

    // 合併兩個排好的半邊，順便數「左邊的數比右邊的數大」有幾對
    int i = lo, j = mid, k = lo;
    while (i < mid && j < hi) {
        if (a[i] <= a[j]) {
            tmp[k++] = a[i++];
        } else {
            count += mid - i;     // a[j] 比左邊還沒放的 a[i..mid-1] 都小
            tmp[k++] = a[j++];
        }
    }
    while (i < mid) tmp[k++] = a[i++];
    while (j < hi) tmp[k++] = a[j++];
    for (int t = lo; t < hi; t++) a[t] = tmp[t];
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    a.resize(n);
    tmp.resize(n);
    for (auto& v : a) cin >> v;

    cout << sortCount(0, n) << "\n";
    return 0;
}
