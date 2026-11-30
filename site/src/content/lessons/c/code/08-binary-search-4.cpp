#include <iostream>
#include <vector>
using namespace std;

int main() {
    // 想找最後一個 <= x 的位置，結果停不下來
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    int x;
    cin >> x;
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] <= x) lo = mid;
        else hi = mid - 1;
    }
    cout << lo << "\n";
    return 0;
}
