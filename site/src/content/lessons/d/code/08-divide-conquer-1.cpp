#include <iostream>
#include <vector>
using namespace std;

vector<int> a, tmp;

void mergeSort(int l, int r) {                 // 排好 a[l] 到 a[r - 1]（不包含 r）
    if (r - l <= 1) return;                    // 只剩 0 或 1 個：本來就排好了
    int mid = (l + r) / 2;
    mergeSort(l, mid);                         // 分：左半邊
    mergeSort(mid, r);                         //     右半邊
    int i = l, j = mid, k = l;                 // 合：兩邊都已經排好，每次拿兩邊最前面比較小的
    while (i < mid && j < r) {
        if (a[i] <= a[j]) tmp[k++] = a[i++];
        else tmp[k++] = a[j++];
    }
    while (i < mid) tmp[k++] = a[i++];         // 左邊剩下的
    while (j < r) tmp[k++] = a[j++];           // 右邊剩下的
    for (int t = l; t < r; t++) a[t] = tmp[t];
}

int main() {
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
