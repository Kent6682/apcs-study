#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<vector<int>> d(n, vector<int>(n));          // d[i][j]：從城市 i 到城市 j 的距離
    for (auto& row : d)
        for (int& x : row) cin >> x;

    vector<int> order;                                 // 起點 0 以外的城市，先由小到大排好
    for (int i = 1; i < n; i++) order.push_back(i);
    int best = 1000000000;
    do {
        int total = 0, at = 0;
        for (int city : order) {
            total += d[at][city];
            at = city;
        }
        total += d[at][0];                             // 最後回到起點
        best = min(best, total);
    } while (next_permutation(order.begin(), order.end()));    // 換成下一種順序
    cout << best << "\n";
    return 0;
}
