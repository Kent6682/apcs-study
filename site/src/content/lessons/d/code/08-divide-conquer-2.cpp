#include <iostream>
#include <vector>
using namespace std;

vector<int> a, tmp;
long long inv = 0;                             // 逆序數對的個數

void mergeSort(int l, int r) {
    if (r - l <= 1) return;
    int mid = (l + r) / 2;
    mergeSort(l, mid);
    mergeSort(mid, r);
    int i = l, j = mid, k = l;
    while (i < mid && j < r) {
        if (a[i] <= a[j]) {
            tmp[k++] = a[i++];
        } else {
            inv += mid - i;                    // 左邊還沒拿的 mid - i 個，都比 a[j] 大
            tmp[k++] = a[j++];
        }
    }
    while (i < mid) tmp[k++] = a[i++];
    while (j < r) tmp[k++] = a[j++];
    for (int t = l; t < r; t++) a[t] = tmp[t];
}

int main() {
    int n;
    cin >> n;
    a.resize(n);
    tmp.resize(n);
    for (int& x : a) cin >> x;
    mergeSort(0, n);
    cout << inv << "\n";
    return 0;
}
