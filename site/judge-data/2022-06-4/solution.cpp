#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int n, m;
vector<int> a, b;

// 不翻轉的情況下，兩段等長子區間的內積最大是多少
long long bestProduct() {
    long long best = (long long)a[0] * b[0];
    // 把 a[i] 和 b[j] 配成一對。i - j 固定的那些配對排成一條斜線，
    // 兩段等長子區間的內積，就是某一條斜線上連續一段的總和。
    for (int start = -(m - 1); start <= n - 1; start++) {   // start = i - j
        long long run = 0;   // 以目前這一對結尾的連續一段，最大的總和
        for (int j = max(0, -start); j < m && j + start < n; j++) {
            long long product = (long long)a[j + start] * b[j];
            run = max(run + product, product);   // 接在前面那一段後面，或是從這一對重新開始
            best = max(best, run);
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cin >> n >> m;
    a.resize(n);
    b.resize(m);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < m; j++) cin >> b[j];

    long long answer = bestProduct();
    // 只翻轉其中一個陣列。兩個都翻轉等於沒翻，翻 A 和翻 B 的效果也一樣，所以試這一種就夠了
    reverse(b.begin(), b.end());
    answer = max(answer, bestProduct());

    cout << answer << "\n";
    return 0;
}
