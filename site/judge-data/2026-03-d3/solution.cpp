#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<int> p(k);
    for (int i = 0; i < k; i++) cin >> p[i];
    vector<vector<int>> cost(n + 1, vector<int>(n + 1));
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++) cin >> cost[i][j];

    const long long INF = 1e18;
    // 剛做完一個任務時，一定有一個人站在那個任務的地點 last。
    // dp[x]：另一個人站在地點 x 時，到目前為止的最小花費。
    vector<long long> dp(n + 1, INF);
    int last = 1;   // 一開始兩個人都在地點 1，當成「剛在地點 1 做完任務」
    dp[1] = 0;

    for (int i = 0; i < k; i++) {
        int next = p[i];
        // 做法二：換另一個人（在 x）去做，原本那個人留在 last
        long long swapBest = INF;
        for (int x = 1; x <= n; x++)
            if (dp[x] < INF) swapBest = min(swapBest, dp[x] + cost[x][next]);

        // 做法一：站在 last 的人繼續去做，另一個人不動
        int move = cost[last][next];
        for (int x = 1; x <= n; x++)
            if (dp[x] < INF) dp[x] += move;

        dp[last] = min(dp[last], swapBest);
        last = next;
    }

    // 最後兩個人都要回到地點 n
    long long answer = INF;
    for (int x = 1; x <= n; x++)
        if (dp[x] < INF) answer = min(answer, dp[x] + cost[last][n] + cost[x][n]);
    cout << answer << "\n";
    return 0;
}
