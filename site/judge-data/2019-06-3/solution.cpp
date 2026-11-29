#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int m, n;
    cin >> m >> n;
    vector<long long> sets(n);   // 每組 CP 有哪些角色，用位元表示
    for (int i = 0; i < n; i++) {
        string s;
        cin >> s;
        long long mask = 0;
        for (char ch : s) {
            int id = (ch >= 'A' && ch <= 'Z') ? ch - 'A' : ch - 'a' + 26;
            mask |= 1LL << id;
        }
        sets[i] = mask;
    }

    sort(sets.begin(), sets.end());
    long long full = (1LL << m) - 1;   // 前 m 個角色全部都有
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        long long want = full ^ sets[i];   // 和這一組互補的集合
        auto range = equal_range(sets.begin(), sets.end(), want);
        pairs += range.second - range.first;
    }

    cout << pairs / 2 << "\n";   // 每一對被兩邊各數了一次
    return 0;
}
