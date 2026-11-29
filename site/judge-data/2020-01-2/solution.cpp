#include <iostream>
#include <cstdlib>
using namespace std;

int a[10][100], b[10][100];

int main() {
    int s, t, n, m, r;
    cin >> s >> t >> n >> m >> r;

    int sumA = 0;
    for (int i = 0; i < s; i++)
        for (int j = 0; j < t; j++) {
            cin >> a[i][j];
            sumA += a[i][j];
        }
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> b[i][j];

    int count = 0;    // 距離不超過 r 的區塊有幾個
    int best = -1;    // 這些區塊裡，總和和 A 最接近的差；-1 代表還沒有
    for (int top = 0; top + s <= n; top++) {
        for (int left = 0; left + t <= m; left++) {
            // 區塊的左上角在 B 的 (top, left)
            int diff = 0, sum = 0;
            for (int i = 0; i < s; i++)
                for (int j = 0; j < t; j++) {
                    int v = b[top + i][left + j];
                    if (v != a[i][j]) diff++;
                    sum += v;
                }
            if (diff <= r) {
                count++;
                int gap = abs(sum - sumA);
                if (best == -1 || gap < best) best = gap;
            }
        }
    }

    cout << count << "\n" << best << "\n";
    return 0;
}
