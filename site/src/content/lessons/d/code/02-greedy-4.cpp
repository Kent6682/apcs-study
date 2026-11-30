#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    // 想選出最多個不衝突的活動，結果少選了
    int n;
    cin >> n;
    vector<pair<int, int>> act(n);                 // （開始時間, 結束時間）：照開始時間排序
    for (auto& [s, e] : act) cin >> s >> e;
    sort(act.begin(), act.end());
    int count = 0, lastEnd = -1;
    for (auto [s, e] : act) {
        if (s >= lastEnd) {
            count++;
            lastEnd = e;
        }
    }
    cout << "最多 " << count << " 個\n";
    return 0;
}
