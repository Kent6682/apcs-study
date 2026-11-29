#include <iostream>
#include <vector>
using namespace std;

int main() {
    int N, M, R, C;
    cin >> N >> M >> R >> C;
    vector<vector<int>> a(N, vector<int>(M));
    for (int i = 0; i < N; i++)
        for (int j = 0; j < M; j++) cin >> a[i][j];

    // seen[f] 記「第 f 種花最近一次是在第幾塊區域裡看到的」。
    // 每換一塊區域就換一個編號，這樣不用每次把整個陣列清成 0。
    vector<int> seen(N * M + 1, 0);
    int stamp = 0;

    int bestI = -1, bestJ = -1, bestKinds = -1;
    for (int i = 0; i + R <= N; i++) {
        for (int j = 0; j + C <= M; j++) {
            stamp++;
            int kinds = 0;
            bool blocked = false;
            for (int r = i; r < i + R && !blocked; r++) {
                for (int c = j; c < j + C; c++) {
                    if (a[r][c] == -1) {
                        blocked = true;
                        break;
                    }
                    if (seen[a[r][c]] != stamp) {   // 這塊區域裡第一次看到這種花
                        seen[a[r][c]] = stamp;
                        kinds++;
                    }
                }
            }
            if (blocked) continue;

            // 依序比：種類多的好；一樣多就 i + j 小的好；再一樣就 i 小的好
            bool better;
            if (kinds != bestKinds) better = kinds > bestKinds;
            else if (i + j != bestI + bestJ) better = i + j < bestI + bestJ;
            else better = i < bestI;
            if (better) {
                bestKinds = kinds;
                bestI = i;
                bestJ = j;
            }
        }
    }
    cout << bestI << " " << bestJ << " " << bestKinds << "\n";
    return 0;
}
