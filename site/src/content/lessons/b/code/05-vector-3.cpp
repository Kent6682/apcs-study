#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> v = {4, 9, 2, 9, 5, 1};
    cout << max(3, 8) << " " << min(3, 8) << "\n";
    cout << *max_element(v.begin(), v.end()) << " " << *min_element(v.begin(), v.end()) << "\n";
    cout << count(v.begin(), v.end(), 9) << "\n";              // 9 出現幾次
    cout << find(v.begin(), v.end(), 5) - v.begin() << "\n";   // 5 在哪個位置（從 0 開始）

    reverse(v.begin(), v.end());                               // 整個倒過來
    for (int x : v) cout << x << " ";
    cout << "\n";

    reverse(v.begin() + 1, v.begin() + 4);                     // 只倒過來 v[1] 到 v[3]
    for (int x : v) cout << x << " ";
    cout << "\n";

    swap(v[0], v[5]);                                          // 交換兩個位置
    for (int x : v) cout << x << " ";
    cout << "\n";
    return 0;
}
