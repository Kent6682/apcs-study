#include <iostream>
using namespace std;

int main() {
    char c;
    int cnt[26] = {};                          // cnt[0] 是 a，cnt[25] 是 z
    while (cin >> c) {                         // 跳過空白，一次讀一個字元
        if (c >= 'A' && c <= 'Z') c = c - 'A' + 'a';    // 大寫換成小寫
        if (c >= 'a' && c <= 'z') cnt[c - 'a']++;
    }
    for (int i = 0; i < 26; i++) {
        if (cnt[i] > 0) cout << (char)('a' + i) << " " << cnt[i] << "\n";
    }
    return 0;
}
