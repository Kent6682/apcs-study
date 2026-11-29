#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<long long> x(n);
    for (int i = 0; i < n; i++) cin >> x[i];
    sort(x.begin(), x.end());

    // pre[i]：排序後前 i 個座標的總和
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + x[i];

    // cost[i]：排序後第 i 到第 i + k - 1 個人開一場會的最小移動總和。
    // 開會地點選在中間那個人的位置（中位數）最省。
    int windows = n - k + 1;
    vector<long long> cost(windows);
    for (int i = 0; i < windows; i++) {
        int mid = i + k / 2;
        long long left = x[mid] * (mid - i) - (pre[mid] - pre[i]);                      // 中間左邊的人走過來
        long long right = (pre[i + k] - pre[mid + 1]) - x[mid] * (i + k - 1 - mid);     // 中間右邊的人走過來
        cost[i] = left + right;
    }

    // bestBefore[i]：起點在 0 到 i 之間的所有場次裡，最小的成本
    vector<long long> bestBefore(windows);
    bestBefore[0] = cost[0];
    for (int i = 1; i < windows; i++) bestBefore[i] = min(bestBefore[i - 1], cost[i]);

    // 第二場從 j 開始，第一場就必須在 j - k 或更前面開始，兩場才不會重疊
    long long answer = -1;
    for (int j = k; j < windows; j++) {
        long long total = cost[j] + bestBefore[j - k];
        if (answer < 0 || total < answer) answer = total;
    }
    cout << answer << "\n";
    return 0;
}
