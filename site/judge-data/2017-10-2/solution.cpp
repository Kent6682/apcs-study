#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main() {
    int k;
    string s;
    cin >> k >> s;
    int n = s.size();

    int best = 0;
    int cur = 0;    // 目前接到這裡為止的交錯字串長度
    int i = 0;
    while (i < n) {
        // 找出從 i 開始、大小寫相同的一整段
        int j = i;
        while (j < n && (isupper(s[j]) != 0) == (isupper(s[i]) != 0)) j++;
        int len = j - i;

        if (len < k) {
            cur = 0;                          // 太短，接不下去
        } else if (len == k) {
            cur += k;                         // 剛好，接上去
            if (cur > best) best = cur;
        } else {
            // 太長：它的前 k 個可以接在前面的後面，當成結尾
            if (cur + k > best) best = cur + k;
            cur = k;                          // 它的後 k 個可以當成新的開頭
        }
        i = j;
    }

    cout << best << "\n";
    return 0;
}
