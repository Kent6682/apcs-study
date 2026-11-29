#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int m, n, k;
    cin >> m >> n >> k;
    vector<string> hive(m);
    for (int i = 0; i < m; i++) cin >> hive[i];

    // 六個方向各自讓「列」和「欄」變多少
    // 0 右上、1 右、2 右下、3 左下、4 左、5 左上
    int dr[6] = {-1, 0, 1, 1, 0, -1};
    int dc[6] = {0, 1, 1, 0, -1, -1};

    int r = m - 1, c = 0;        // 從左下角出發
    string path;
    bool seen[128] = {false};    // 每個字元有沒有經過
    int kinds = 0;

    for (int i = 0; i < k; i++) {
        int d;
        cin >> d;
        int nr = r + dr[d], nc = c + dc[d];
        // 沒有撞牆才移動，撞牆就留在原地
        if (nr >= 0 && nr < m && nc >= 0 && nc < n) {
            r = nr;
            c = nc;
        }
        char ch = hive[r][c];    // 不管有沒有移動，這一步都要記下所在的格子
        path += ch;
        if (!seen[(int)ch]) {
            seen[(int)ch] = true;
            kinds++;
        }
    }

    cout << path << "\n" << kinds << "\n";
    return 0;
}
