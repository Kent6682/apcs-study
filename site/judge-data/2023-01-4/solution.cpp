#include <algorithm>
#include <iostream>
#include <set>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<pair<int, int>> acts(n);   // (結束時間, 開始時間)，方便照結束時間排序
    for (int i = 0; i < n; i++) cin >> acts[i].second;
    for (int i = 0; i < n; i++) cin >> acts[i].first;
    sort(acts.begin(), acts.end());

    // 每台機器目前借到什麼時候。-1 代表還沒借出去
    multiset<int> busyUntil;
    for (int i = 0; i < k; i++) busyUntil.insert(-1);

    int held = 0;
    for (int i = 0; i < n; i++) {
        int start = acts[i].second, finish = acts[i].first;
        // 找「在 start 之前就空下來」的機器裡，最晚空下來的那一台
        auto it = busyUntil.lower_bound(start);   // 第一台 >= start 的；它前面那一台就是要找的
        if (it == busyUntil.begin()) continue;    // 沒有任何機器來得及，放棄這個活動
        --it;
        busyUntil.erase(it);
        busyUntil.insert(finish);
        held++;
    }

    cout << held << "\n";
    return 0;
}
