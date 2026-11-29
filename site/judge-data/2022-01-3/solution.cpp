#include <iostream>
#include <string>
#include <unordered_set>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int m;
    cin >> m;
    vector<string> sticks(m);
    unordered_set<string> all;
    for (int i = 0; i < m; i++) {
        cin >> sticks[i];
        all.insert(sticks[i]);
    }

    long long pairs = 0;
    // 每一對由比較長的那支籤來數。
    // 長的籤 S 和短的籤 T 接起來是「同一段重複兩次」，
    // 代表 S 的開頭 b 個字和結尾 b 個字一樣，而 T 剛好是 S 去掉頭尾各 b 個字之後剩下的中間。
    for (const string& s : sticks) {
        int len = (int)s.size();
        for (int b = 1; 2 * b < len; b++) {
            // 開頭 b 個字和結尾 b 個字是否相同
            if (s.compare(0, b, s, len - b, b) != 0) continue;
            // 中間那一段有沒有在籤筒裡
            if (all.count(s.substr(b, len - 2 * b))) pairs++;
        }
    }

    cout << pairs << "\n";
    return 0;
}
