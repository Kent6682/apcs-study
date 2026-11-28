#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int m, n, k;
    cin >> m >> n >> k;
    vector<string> wheel(m);
    for (int i = 0; i < m; i++) cin >> wheel[i];

    // off[i]：第 i 個轉盤到目前為止總共往右轉了幾格（已對 n 取餘數）
    vector<int> off(m, 0);
    long long total = 0;

    for (int round = 0; round < k; round++) {
        for (int i = 0; i < m; i++) {
            int d;
            cin >> d;
            off[i] = ((off[i] + d) % n + n) % n;   // 負數取餘數要補回正數
        }
        for (int col = 0; col < n; col++) {
            int cnt[26] = {0};
            int best = 0;
            for (int i = 0; i < m; i++) {
                // 往右轉 off 格後，第 col 格的字母原本在 col - off
                char c = wheel[i][((col - off[i]) % n + n) % n];
                cnt[c - 'a']++;
                best = max(best, cnt[c - 'a']);
            }
            total += best;
        }
    }
    cout << total << "\n";
    return 0;
}
