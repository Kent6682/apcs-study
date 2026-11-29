#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;

    // 差分：先只在每個工作的開頭加、結尾的下一格減，最後一次累加起來
    vector<long long> load(n + 2, 0);
    for (int i = 0; i < m; i++) {
        int l, r, w;
        cin >> l >> r >> w;
        load[l] += w;
        load[r + 1] -= w;
    }
    for (int i = 1; i <= n; i++) load[i] += load[i - 1];
    // 現在 load[i] 是第 i 個位置總共要生產幾單位

    vector<long long> need(load.begin() + 1, load.begin() + n + 1);
    vector<long long> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];

    // 要生產最多的位置，放最快的機器
    sort(need.begin(), need.end(), greater<long long>());
    sort(t.begin(), t.end());

    long long total = 0;
    for (int i = 0; i < n; i++) total += need[i] * t[i];

    cout << total << "\n";
    return 0;
}
