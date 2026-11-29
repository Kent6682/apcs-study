#include <algorithm>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<string> s(k);
    for (int i = 0; i < k; i++) cin >> s[i];

    // 一模一樣的紀錄留一筆就好
    sort(s.begin(), s.end());
    s.erase(unique(s.begin(), s.end()), s.end());
    k = s.size();

    // ov[i][j]：s[j] 緊接在 s[i] 後面時，最多可以重疊幾個字母
    // （s[i] 的結尾幾個字母 = s[j] 的開頭幾個字母）
    vector<vector<int>> ov(k, vector<int>(k, 0));
    for (int i = 0; i < k; i++)
        for (int j = 0; j < k; j++) {
            if (i == j) continue;
            for (int len = n - 1; len >= 1; len--) {
                if (s[i].compare(n - len, len, s[j], 0, len) == 0) {
                    ov[i][j] = len;
                    break;
                }
            }
        }

    vector<int> order(k);
    iota(order.begin(), order.end(), 0);   // 0, 1, ..., k - 1

    string best;
    do {
        // 先只算長度，比目前的答案長就不用真的接起來
        int length = n;
        for (int i = 1; i < k; i++) length += n - ov[order[i - 1]][order[i]];
        if (!best.empty() && length > (int)best.size()) continue;

        string cur = s[order[0]];
        for (int i = 1; i < k; i++) cur += s[order[i]].substr(ov[order[i - 1]][order[i]]);

        if (best.empty() || cur.size() < best.size() || cur < best) best = cur;
    } while (next_permutation(order.begin(), order.end()));

    cout << best << "\n";
    return 0;
}
