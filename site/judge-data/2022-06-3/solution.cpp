#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

const int SIZE = 30001;       // x 的範圍是 1 到 30000
const int SHIFT = 30000;      // y 加上這個數就不會是負的

// byRow[y]：這一列上的鏡子，(x, 種類)，照 x 排序
// byCol[x]：這一欄上的鏡子，(y, 種類)，照 y 排序
vector<pair<int, int>> byRow[2 * SHIFT + 1];
vector<pair<int, int>> byCol[SIZE];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        int x, y, t;
        cin >> x >> y >> t;
        byRow[y + SHIFT].push_back({x, t});
        byCol[x].push_back({y, t});
    }
    for (auto& row : byRow) sort(row.begin(), row.end());
    for (auto& col : byCol) sort(col.begin(), col.end());

    // 方向：0 右、1 上、2 左、3 下
    int x = 0, y = 0, dir = 0;
    long long hits = 0;

    while (true) {
        int type;
        if (dir == 0 || dir == 2) {
            // 水平前進：在這一列裡找下一面鏡子
            const vector<pair<int, int>>& row = byRow[y + SHIFT];
            if (dir == 0) {
                auto it = upper_bound(row.begin(), row.end(), make_pair(x, 2));   // 第一面 x 比現在大的
                if (it == row.end()) break;
                x = it->first;
                type = it->second;
            } else {
                auto it = lower_bound(row.begin(), row.end(), make_pair(x, -1));  // 第一面 x 不比現在小的
                if (it == row.begin()) break;
                --it;                                                             // 它前面那一面
                x = it->first;
                type = it->second;
            }
        } else {
            // 垂直前進：在這一欄裡找下一面鏡子
            if (x < 1 || x >= SIZE) break;
            const vector<pair<int, int>>& col = byCol[x];
            if (dir == 1) {
                auto it = upper_bound(col.begin(), col.end(), make_pair(y, 2));
                if (it == col.end()) break;
                y = it->first;
                type = it->second;
            } else {
                auto it = lower_bound(col.begin(), col.end(), make_pair(y, -1));
                if (it == col.begin()) break;
                --it;
                y = it->first;
                type = it->second;
            }
        }

        hits++;
        // "/"（種類 0）：右↔上、左↔下。"\"（種類 1）：右↔下、左↔上
        if (type == 0) {
            if (dir == 0) dir = 1;
            else if (dir == 1) dir = 0;
            else if (dir == 2) dir = 3;
            else dir = 2;
        } else {
            if (dir == 0) dir = 3;
            else if (dir == 3) dir = 0;
            else if (dir == 2) dir = 1;
            else dir = 2;
        }
    }

    cout << hits << "\n";
    return 0;
}
