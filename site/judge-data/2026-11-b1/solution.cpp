#include <iostream>
#include <vector>
using namespace std;

int main() {
    int m, n;
    cin >> m >> n;
    vector<vector<int>> p(m, vector<int>(n));   // p[i][j]：第 i 家店第 j 項商品的標價
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++) cin >> p[i][j];
    vector<int> d(m);
    for (int i = 0; i < m; i++) cin >> d[i];

    int total = 0;
    for (int j = 0; j < n; j++) {
        int bestShop = -1, bestPrice = 0;
        for (int i = 0; i < m; i++) {
            if (p[i][j] == -1) continue;              // 這家店沒賣
            // 標價是 100 的倍數，先除以 100 再乘，結果一定是整數
            int price = p[i][j] / 100 * (100 - d[i]);
            // 只有「更便宜」才換，一樣便宜時就會留下編號小的店
            if (bestShop == -1 || price < bestPrice) {
                bestShop = i;
                bestPrice = price;
            }
        }
        if (j > 0) cout << " ";
        cout << bestShop + 1;
        total += bestPrice;
    }
    cout << "\n" << total << "\n";
    return 0;
}
