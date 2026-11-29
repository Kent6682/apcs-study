#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long m, p;
    cin >> n >> m >> p;
    vector<pair<long long, long long>> bus(n);   // (終點, 起點)，這樣排序時會先比終點
    for (int i = 0; i < n; i++) cin >> bus[i].second;
    for (int i = 0; i < n; i++) cin >> bus[i].first;
    sort(bus.begin(), bus.end());

    // pos：有可能站著等車的位置（0 和各路線的終點），由小到大
    // pre[i]：到達 pos[0..i] 這些位置的方法數加起來（已經取餘數）
    vector<long long> pos, pre;
    pos.push_back(0);
    pre.push_back(1 % p);        // 一開始就在位置 0，算一種

    long long answer = 0;
    int i = 0;
    while (i < n) {
        long long end = bus[i].first;
        long long ways = 0;      // 到達 end 的方法數
        // 終點相同的路線一起處理。這時 pos 裡的位置都比 end 小。
        int j = i;
        while (j < n && bus[j].first == end) {
            long long start = bus[j].second;
            // 可以上車的位置是 start 到 end - 1。找出 pos 裡第一個 >= start 的。
            int lo = lower_bound(pos.begin(), pos.end(), start) - pos.begin();
            int hi = (int)pos.size() - 1;
            if (lo <= hi) {
                long long sum = pre[hi] - (lo > 0 ? pre[lo - 1] : 0);
                ways = ((ways + sum) % p + p) % p;
            }
            j++;
        }
        pos.push_back(end);
        pre.push_back((pre.back() + ways) % p);
        if (end == m) answer = ways;
        i = j;
    }

    cout << answer % p << "\n";
    return 0;
}
