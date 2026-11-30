#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<pair<int, int>> act(n);                 // 存成（結束時間, 開始時間），排序時就照結束時間
    for (auto& [e, s] : act) cin >> s >> e;
    sort(act.begin(), act.end());
    int count = 0, lastEnd = -1;
    for (auto [e, s] : act) {
        if (s >= lastEnd) {                        // 和上一個選的活動不衝突
            count++;
            lastEnd = e;
            cout << "選 " << s << " 到 " << e << "\n";
        }
    }
    cout << "最多 " << count << " 個\n";
    return 0;
}
