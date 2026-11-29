#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int m, n;
    cin >> m >> n;
    vector<string> keys(m);
    for (int i = 0; i < m; i++) cin >> keys[i];
    string t;
    cin >> t;

    // 加密是照順序用每一把鑰匙，解密要倒過來，從最後一把開始
    for (int k = m - 1; k >= 0; k--) {
        const string& e = keys[k];

        // 還原第二步：加密時 0 是從前面拿、1 是從後面拿，所以知道每個字元原本在哪裡
        string s(n, ' ');
        int front = 0, back = n - 1;
        int ones = 0;
        for (int i = 0; i < n; i++) {
            if (e[i] == '0') s[front++] = t[i];
            else {
                s[back--] = t[i];
                ones++;
            }
        }

        // 還原第一步：1 有奇數個的話，加密時前後兩半交換過，再換一次就換回來了
        if (ones % 2 == 1) {
            int half = n / 2;
            for (int i = 0; i < half; i++) swap(s[i], s[n - half + i]);
        }

        t = s;
    }

    cout << t << "\n";
    return 0;
}
