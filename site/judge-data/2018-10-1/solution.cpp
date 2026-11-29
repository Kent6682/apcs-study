#include <iostream>
#include <string>
using namespace std;

// 字串裡有幾種不同的字母
int kinds(const string& s) {
    bool seen[26] = {false};
    int count = 0;
    for (char ch : s) {
        if (!seen[ch - 'A']) {
            seen[ch - 'A'] = true;
            count++;
        }
    }
    return count;
}

int main() {
    int n;
    cin >> n;
    string best;
    int bestKinds = 0;
    for (int i = 0; i < n; i++) {
        string s;
        cin >> s;
        int k = kinds(s);
        // 第一個字串直接記下來；之後種類更少，或種類一樣但字典順序比較前面，就換掉
        if (i == 0 || k < bestKinds || (k == bestKinds && s < best)) {
            best = s;
            bestKinds = k;
        }
    }
    cout << best << "\n";
    return 0;
}
