#include <cstdlib>
#include <iostream>
using namespace std;

int main() {
    int H, W, N;
    cin >> H >> W >> N;
    int canvas[20][20] = {0};

    for (int q = 0; q < N; q++) {
        int r, c, t, x;
        cin >> r >> c >> t >> x;
        // 畫布很小，直接檢查每一格離 (r, c) 夠不夠近
        for (int i = 0; i < H; i++)
            for (int j = 0; j < W; j++)
                if (abs(i - r) + abs(j - c) <= t) canvas[i][j] += x;
    }

    for (int i = 0; i < H; i++) {
        for (int j = 0; j < W; j++) {
            if (j > 0) cout << " ";
            cout << canvas[i][j];
        }
        cout << "\n";
    }
    return 0;
}
