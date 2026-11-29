#include <algorithm>
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    int k;
    cin >> s >> k;
    int n = s.size();

    for (int q = 0; q < k; q++) {
        int op;
        cin >> op;

        if (op == 0) {
            // 兩兩交換：第 0、1 個交換，第 2、3 個交換……
            for (int i = 0; i + 1 < n; i += 2) swap(s[i], s[i + 1]);
        } else if (op == 1) {
            // 兩兩排序：每一對裡，比較小的字母放前面
            for (int i = 0; i + 1 < n; i += 2)
                if (s[i] > s[i + 1]) swap(s[i], s[i + 1]);
        } else {
            // 完美重排：前半和後半一個一個交錯
            string t(n, ' ');
            int half = n / 2;
            for (int i = 0; i < half; i++) {
                t[2 * i] = s[i];              // 前半的第 i 個
                t[2 * i + 1] = s[half + i];   // 後半的第 i 個
            }
            s = t;
        }
    }

    cout << s << "\n";
    return 0;
}
