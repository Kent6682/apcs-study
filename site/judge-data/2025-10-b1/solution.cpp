#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int R, C, D;
    cin >> R >> C >> D;
    vector<vector<int>> height(R, vector<int>(C, D));

    int K;
    cin >> K;
    vector<int> dr(K), dc(K);          // 每隻恐龍的位置
    vector<bool> awake(K, true);
    for (int i = 0; i < K; i++) cin >> dr[i] >> dc[i];

    int M;
    cin >> M;
    for (int q = 0; q < M; q++) {
        int a, b, S, d;
        cin >> a >> b >> S >> d;
        int half = S / 2;              // 邊長是奇數，中心往四個方向各延伸 half 格
        int r1 = a - half, r2 = a + half, c1 = b - half, c2 = b + half;

        // 範圍內有沒有清醒的恐龍？有的話全部變成暈眩
        bool hit = false;
        for (int i = 0; i < K; i++) {
            if (awake[i] && dr[i] >= r1 && dr[i] <= r2 && dc[i] >= c1 && dc[i] <= c2) {
                awake[i] = false;
                hit = true;
            }
        }
        if (hit) continue;             // 有恐龍擋著，地面不會凹下去

        // 沒有清醒的恐龍，範圍內（而且在地圖內）的地面都下降 d
        for (int r = max(r1, 0); r <= min(r2, R - 1); r++)
            for (int c = max(c1, 0); c <= min(c2, C - 1); c++) height[r][c] -= d;
    }

    int highest = height[0][0], lowest = height[0][0];
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) {
            if (height[r][c] > highest) highest = height[r][c];
            if (height[r][c] < lowest) lowest = height[r][c];
        }
    int stillAwake = 0;
    for (int i = 0; i < K; i++)
        if (awake[i]) stillAwake++;

    cout << highest << " " << lowest << " " << stillAwake << "\n";
    return 0;
}
