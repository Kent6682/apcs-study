#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> a = {1, 3, 3, 5, 8, 9, 12, 15};
    int lb = lower_bound(a.begin(), a.end(), 3) - a.begin();    // 第一個 >= 3 的位置
    int ub = upper_bound(a.begin(), a.end(), 3) - a.begin();    // 第一個 > 3 的位置
    cout << lb << " " << ub << "\n";
    cout << "3 出現 " << ub - lb << " 次\n";

    int l = 4, r = 12;                                          // 介於 l 和 r 之間的有幾個
    int cnt = upper_bound(a.begin(), a.end(), r) - lower_bound(a.begin(), a.end(), l);
    cout << "介於 " << l << " 和 " << r << " 之間的有 " << cnt << " 個\n";
    return 0;
}
