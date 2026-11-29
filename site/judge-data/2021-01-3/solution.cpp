#include <iostream>
#include <set>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, len;
    cin >> n >> len;
    vector<int> where(n + 1);   // where[i]：第 i 刀切在哪個位置
    for (int k = 0; k < n; k++) {
        int x, i;
        cin >> x >> i;
        where[i] = x;
    }

    // 目前所有的斷點，包含棍子的兩端
    set<int> cuts;
    cuts.insert(0);
    cuts.insert(len);

    long long total = 0;
    for (int i = 1; i <= n; i++) {
        int x = where[i];
        // 這一刀切的那一段，是從 x 左邊最近的斷點到右邊最近的斷點
        auto right = cuts.upper_bound(x);
        auto left = right;
        --left;
        total += *right - *left;
        cuts.insert(x);
    }

    cout << total << "\n";
    return 0;
}
