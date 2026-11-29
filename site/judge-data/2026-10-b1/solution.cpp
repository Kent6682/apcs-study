#include <iostream>
#include <vector>
using namespace std;

int main() {
    int R, C, K;
    cin >> R >> C >> K;
    vector<vector<int>> value(R + 1, vector<int>(C + 1, -1));   // -1：還沒被探勘過

    for (int q = 0; q < K; q++) {
        int r, c, s, t;
        cin >> r >> c >> s >> t;
        // 探勘範圍是第 r - s 到 r + s 列、第 c - t 到 c + t 欄
        for (int i = r - s; i <= r + s; i++) {
            for (int j = c - t; j <= c + t; j++) {
                int x;
                cin >> x;   // 不管在不在地圖內，都要把這個數讀掉
                if (i < 1 || i > R || j < 1 || j > C) continue;

                // 把探勘值還原成寶藏價值：照「加工」的相反順序拆回去
                if (i == r && j == c) x /= 2;      // 中心格子被乘過 2
                if (i == 1 || i == R) x -= 1;      // 最上、最下列被加過 1
                value[i][j] = x;
            }
        }
    }

    for (int i = 1; i <= R; i++) {
        for (int j = 1; j <= C; j++) {
            if (j > 1) cout << " ";
            cout << value[i][j];
        }
        cout << "\n";
    }
    return 0;
}
