#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<int> a(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];

    // from[i]：以第 i 攤結尾、沒有重複美食的區間，最左可以從哪一攤開始
    vector<int> from(n + 1);
    vector<int> last(100001, 0);   // 每種美食上一次出現在第幾攤
    int start = 1;
    for (int i = 1; i <= n; i++) {
        start = max(start, last[a[i]] + 1);   // 同一種美食上次出現的位置不能包進來
        from[i] = start;
        last[a[i]] = i;
    }

    // best[i]：只看前 i 攤，目前這幾位品嚐員最多吃幾攤
    vector<int> prev(n + 1, 0), best(n + 1, 0);
    for (int j = 1; j <= k; j++) {
        best[0] = 0;
        for (int i = 1; i <= n; i++) {
            // 第 i 攤沒有人吃，或是最後一位品嚐員吃 from[i] 到 i 這一段
            best[i] = max(best[i - 1], prev[from[i] - 1] + (i - from[i] + 1));
        }
        prev = best;
    }

    cout << prev[n] << "\n";
    return 0;
}
