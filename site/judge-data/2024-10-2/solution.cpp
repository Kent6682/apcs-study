#include <iostream>
#include <vector>
using namespace std;

int main() {
    int M, N, k, r, c;
    cin >> M >> N >> k >> r >> c;
    vector<vector<int>> gem(M, vector<int>(N));
    for (int i = 0; i < M; i++)
        for (int j = 0; j < N; j++) cin >> gem[i][j];

    // 四個方向照「右、下、左、上」排，往右轉就是換成下一個
    int dr[4] = {0, 1, 0, -1};
    int dc[4] = {1, 0, -1, 0};
    int d = 0;            // 一開始朝右

    // 往方向 dir 走一步會不會撞牆或走出地圖
    auto blocked = [&](int dir) {
        int nr = r + dr[dir], nc = c + dc[dir];
        return nr < 0 || nr >= M || nc < 0 || nc >= N || gem[nr][nc] == -1;
    };

    long long score = 0;
    int picked = 0;
    while (gem[r][c] != 0) {
        score += gem[r][c];   // 先把這一格的寶石數加進分數
        gem[r][c]--;          // 再撿走一顆
        picked++;

        if (score % k == 0) d = (d + 1) % 4;

        // 面前不能走就一直右轉。四個方向都不能走的話就停在原地。
        int turns = 0;
        while (blocked(d) && turns < 4) {
            d = (d + 1) % 4;
            turns++;
        }
        if (turns == 4) break;

        r += dr[d];
        c += dc[d];
    }

    cout << picked << "\n";
    return 0;
}
