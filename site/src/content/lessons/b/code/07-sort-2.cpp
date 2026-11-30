#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    sort(v.begin(), v.end());
    cout << "最小 " << v[0] << "，最大 " << v[n - 1] << "，中位數 " << v[n / 2] << "\n";

    v.erase(unique(v.begin(), v.end()), v.end());    // 刪掉連在一起的重複
    cout << "不同的數有 " << v.size() << " 個：";
    for (int x : v) cout << x << " ";
    cout << "\n";
    return 0;
}
