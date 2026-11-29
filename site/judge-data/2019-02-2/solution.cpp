#include <iostream>
#include <vector>
using namespace std;

const int MAXLEN = 10000;   // 題目保證紅色區段不會比這個長

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<int> red(n + 2, 0);       // 1 到 n；兩端多留一格白色，就不用檢查邊界
    for (int i = 1; i <= n; i++) cin >> red[i];

    vector<int> len(n + 2, 0);       // 只在每個區段的兩個端點上記錄這個區段的長度
    vector<int> cnt(MAXLEN + 1, 0);  // cnt[L]：長度 L 的區段有幾個
    int longest = 0;

    // 一開始的區段
    for (int i = 1; i <= n; ) {
        if (red[i] == 0) { i++; continue; }
        int j = i;
        while (j + 1 <= n && red[j + 1] == 1) j++;
        int L = j - i + 1;
        len[i] = len[j] = L;
        cnt[L]++;
        if (L > longest) longest = L;
        i = j + 1;
    }

    long long sumLongest = 0, sumShortest = 0;
    for (int step = 0; step <= k; step++) {
        if (step > 0) {
            int p;
            cin >> p;
            int left = red[p - 1] ? len[p - 1] : 0;     // 左邊緊鄰的區段有多長
            int right = red[p + 1] ? len[p + 1] : 0;    // 右邊緊鄰的區段有多長
            if (left > 0) cnt[left]--;
            if (right > 0) cnt[right]--;
            int L = left + right + 1;
            red[p] = 1;
            len[p - left] = len[p + right] = L;         // 新區段的兩個端點
            cnt[L]++;
            if (L > longest) longest = L;               // 區段只會變長，最長的不會變短
        }
        int shortest = 0;
        for (int L = 1; L <= longest; L++) {
            if (cnt[L] > 0) { shortest = L; break; }
        }
        sumLongest += longest;
        sumShortest += shortest;
    }

    cout << sumLongest << "\n" << sumShortest << "\n";
    return 0;
}
