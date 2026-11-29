#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int k, q, r;
    cin >> k >> q >> r;
    string s;
    cin >> s;

    vector<string> history;   // 每次修改之後的字串
    for (int round = 0; round < q; round++) {
        string next(k, ' ');
        for (int i = 0; i < k; i++) {
            int p;
            cin >> p;
            next[p - 1] = s[i];   // 舊字串的第 i 個字元，放到新字串的第 p 個位置
        }
        s = next;
        history.push_back(s);
    }

    // 第 j 行：每次修改之後的字串的第 j 個字元
    for (int j = 0; j < r; j++) {
        for (int round = 0; round < q; round++) cout << history[round][j];
        cout << "\n";
    }
    return 0;
}
