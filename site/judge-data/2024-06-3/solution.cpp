#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    string letters, s;
    int L;
    cin >> letters >> L >> s;
    int K = letters.size();

    // index[ch]：這個字母是集合裡的第幾個（0 開始），不在集合裡就是 -1
    int index[26];
    for (int i = 0; i < 26; i++) index[i] = -1;
    for (int i = 0; i < K; i++) index[letters[i] - 'a'] = i;

    // 把長度 L 的字串看成一個 L 位的 K 進位數。總共有 K 的 L 次方種。
    int total = 1;
    for (int i = 0; i < L; i++) total *= K;
    int high = total / K;            // 最高位的權重，K 的 L - 1 次方
    vector<bool> seen(total, false);

    int code = 0;   // 目前這一段的編號
    int len = 0;    // 目前連續有幾個字母在集合裡（最多算到 L）
    for (char ch : s) {
        int d = index[ch - 'a'];
        if (d < 0) {          // 不在集合裡的字母，前面累積的都作廢
            code = 0;
            len = 0;
            continue;
        }
        if (len == L) code %= high;   // 丟掉最前面的那個字母
        else len++;
        code = code * K + d;          // 接上新的字母
        if (len == L) seen[code] = true;
    }

    // 編號越小字典序越小，所以找第一個沒出現過的編號
    int missing = 0;
    while (missing < total && seen[missing]) missing++;

    // 把編號轉回字串：從最低位開始，一位一位拆出來
    string answer(L, ' ');
    for (int i = L - 1; i >= 0; i--) {
        answer[i] = letters[missing % K];
        missing /= K;
    }
    cout << answer << "\n";
    return 0;
}
