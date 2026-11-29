#include <iostream>
#include <vector>
using namespace std;

int main() {
    int m, s, n;
    cin >> m >> s >> n;
    vector<int> x(n);
    int lent = 0;
    for (auto& v : x) {
        cin >> v;
        lent += v;
    }

    int need = s - (m - lent);   // 還缺幾個櫃子
    if (need <= 0) {
        cout << 0 << "\n";
        return 0;
    }

    // can[t]：能不能請其中幾個人退還，退回來的櫃子剛好是 t 個
    vector<bool> can(lent + 1, false);
    can[0] = true;
    for (int i = 0; i < n; i++) {
        for (int t = lent; t >= x[i]; t--) {     // 由大到小，同一個人才不會被用兩次
            if (can[t - x[i]]) can[t] = true;
        }
    }

    for (int t = need; t <= lent; t++) {
        if (can[t]) {
            cout << t << "\n";
            break;
        }
    }
    return 0;
}
