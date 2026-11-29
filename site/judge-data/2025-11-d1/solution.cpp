#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int k;
int cnt[6];            // 每個堆疊原本有幾個物品
char letter[6][12];    // letter[i][p]：堆疊 i 由上往下第 p 個物品的字母
int score[6][12];
int taken[6];          // 每個堆疊目前已經拿走幾個
vector<int> memo;      // memo[狀態]：從這個狀態開始最多還能再拿幾分，-1 代表還沒算過

// 把「每個堆疊拿走幾個」壓成一個整數。每個堆疊最多 12 個，所以用 13 進位。
int encode() {
    int code = 0;
    for (int i = 0; i < k; i++) code = code * 13 + taken[i];
    return code;
}

int solve() {
    int code = encode();
    if (memo[code] >= 0) return memo[code];

    int best = 0;   // 沒有任何一對可以消，就是 0 分
    for (int i = 0; i < k; i++) {
        if (taken[i] == cnt[i]) continue;          // 堆疊 i 已經空了
        for (int j = i + 1; j < k; j++) {
            if (taken[j] == cnt[j]) continue;
            if (letter[i][taken[i]] != letter[j][taken[j]]) continue;

            int gain = score[i][taken[i]] + score[j][taken[j]];
            taken[i]++;
            taken[j]++;
            best = max(best, gain + solve());
            taken[i]--;
            taken[j]--;
        }
    }
    memo[code] = best;
    return best;
}

int main() {
    cin >> k;
    int states = 1;
    for (int i = 0; i < k; i++) {
        cin >> cnt[i];
        for (int p = 0; p < cnt[i]; p++) cin >> letter[i][p] >> score[i][p];
        states *= 13;
    }
    memo.assign(states, -1);
    cout << solve() << "\n";
    return 0;
}
