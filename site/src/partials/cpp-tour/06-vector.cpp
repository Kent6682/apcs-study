#include <bits/stdc++.h>
using namespace std;

int main() {
    int n = 5;
    vector<int> v(n); // 5 個 0
    for (int i = 0; i < n; i++) v[i] = i * 7 % 5;
    v.push_back(9);
    sort(v.begin(), v.end());

    for (int x : v) cout << x << ' '; // Python：for x in v
    cout << '\n' << v.size() << '\n';

    vector<vector<int>> g(2, vector<int>(3, 1)); // 2 列 3 行，全部是 1
    cout << g[1][2] << '\n';
}
