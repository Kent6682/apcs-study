#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> a(n, vector<int>(m));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> a[i][j];

    vector<int> rows, cols;   // 找到的特殊位置
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            int x = a[i][j];
            int sum = 0;
            // 距離不超過 x 的格子，列最多差 x、欄最多差 x
            for (int r = i - x; r <= i + x; r++) {
                for (int c = j - x; c <= j + x; c++) {
                    if (r < 0 || r >= n || c < 0 || c >= m) continue;   // 超出矩陣
                    if (abs(r - i) + abs(c - j) > x) continue;          // 太遠
                    sum += a[r][c];
                }
            }
            if (sum % 10 == x) {
                rows.push_back(i);
                cols.push_back(j);
            }
        }
    }

    // 一列一列、由左到右找，找到的順序就是題目要的順序
    cout << rows.size() << "\n";
    for (size_t t = 0; t < rows.size(); t++) cout << rows[t] << " " << cols[t] << "\n";
    return 0;
}
