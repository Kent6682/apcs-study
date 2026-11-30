#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& x : v) cin >> x;                    // 加上 &，x 就是 v 裡的那一格

    sort(v.begin(), v.end());                     // 由小到大
    for (int x : v) cout << x << " ";
    cout << "\n";

    sort(v.begin(), v.end(), greater<int>());     // 由大到小
    for (int x : v) cout << x << " ";
    cout << "\n";
    return 0;
}
