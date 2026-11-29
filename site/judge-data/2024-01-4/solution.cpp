#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> pre(n + 1, 0);   // pre[i]：前 i 個數的總和
    for (int i = 1; i <= n; i++) {
        long long a;
        cin >> a;
        pre[i] = pre[i - 1] + a;
    }

    // cost[i][j]：把第 i 到第 j 個數合成一個，最少要花多少
    vector<vector<long long>> cost(n + 2, vector<long long>(n + 2, 0));

    // 從短的區間算到長的區間
    for (int len = 2; len <= n; len++) {
        for (int i = 1; i + len - 1 <= n; i++) {
            int j = i + len - 1;
            long long best = -1;
            // 最後一次合併，是把 i..k 合成的數和 k+1..j 合成的數併在一起
            for (int k = i; k < j; k++) {
                long long left = pre[k] - pre[i - 1];    // i..k 合成之後的值
                long long right = pre[j] - pre[k];       // k+1..j 合成之後的值
                long long total = cost[i][k] + cost[k + 1][j] + llabs(left - right);
                if (best < 0 || total < best) best = total;
            }
            cost[i][j] = best;
        }
    }

    cout << cost[1][n] << "\n";
    return 0;
}
