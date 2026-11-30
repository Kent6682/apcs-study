#include <iostream>
#include <vector>
using namespace std;

vector<int> a, tmp;

void mergeSort(int l, int r) {
    if (r - l <= 1) return;
    int mid = (l + r) / 2;
    mergeSort(l, mid);
    mergeSort(mid, r);
    int i = l, j = mid, k = l;
    while (i < mid && j < r) {
        if (a[i] <= a[j]) tmp[k++] = a[i++];
        else tmp[k++] = a[j++];
    }
    while (j < r) tmp[k++] = a[j++];           // 少了「左邊剩下的」那一段
    for (int t = l; t < r; t++) a[t] = tmp[t];
}

int main() {
    // 想排序，結果有些數字不見了，又多出別的數字
    int n;
    cin >> n;
    a.resize(n);
    tmp.resize(n);
    for (int& x : a) cin >> x;
    mergeSort(0, n);
    for (int x : a) cout << x << " ";
    cout << "\n";
    return 0;
}
