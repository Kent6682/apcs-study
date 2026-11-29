#include <iostream>
#include <vector>
using namespace std;

int n, m;
vector<int> lc, rc;      // 切換器的左出口、右出口接到哪個裝置
vector<long long> w;     // 每個裝置底下所有貨箱的總重量

// 算出裝置 v 底下所有貨箱的總重量
long long total(int v) {
    if (v >= n) return w[v];               // 貨箱：就是它自己的重量
    w[v] = total(lc[v]) + total(rc[v]);
    return w[v];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cin >> n >> m;
    lc.assign(n, 0);
    rc.assign(n, 0);
    w.assign(2 * n, 0);
    for (int i = n; i < 2 * n; i++) cin >> w[i];
    vector<long long> goods(m);
    for (auto& g : goods) cin >> g;
    for (int i = 0; i < n - 1; i++) {
        int p, s, t;
        cin >> p >> s >> t;
        lc[p] = s;
        rc[p] = t;
    }

    total(1);

    for (int k = 0; k < m; k++) {
        int v = 1;
        while (v < n) {                    // 還在切換器上
            w[v] += goods[k];              // 這個貨物最後一定落在 v 底下
            if (w[lc[v]] <= w[rc[v]]) v = lc[v];   // 一樣重走左邊
            else v = rc[v];
        }
        w[v] += goods[k];
        cout << v << (k + 1 < m ? " " : "\n");
    }
    return 0;
}
