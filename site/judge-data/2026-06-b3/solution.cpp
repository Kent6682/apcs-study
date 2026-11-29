#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int N, M;
    cin >> N >> M;
    vector<string> a(N), b(N);
    for (int i = 0; i < N; i++) cin >> a[i];
    for (int i = 0; i < N; i++) cin >> b[i];

    int bestR = -1, bestD = -1;
    for (int r = 0; r < M; r++) {
        for (int d = 0; d < N; d++) {
            // b 向右移 r 次、向下移 d 次之後，(i, j) 這一格的字元
            // 原本在 b 的第 (i - d) 列、第 (j - r) 欄（超出去就繞回另一邊）
            bool same = true;
            for (int i = 0; i < N && same; i++) {
                for (int j = 0; j < M; j++) {
                    if (b[(i - d + N) % N][(j - r + M) % M] != a[i][j]) {
                        same = false;
                        break;
                    }
                }
            }
            if (!same) continue;

            // 總次數少的好；一樣就向下次數少的好
            bool better;
            if (bestR == -1) better = true;
            else if (r + d != bestR + bestD) better = r + d < bestR + bestD;
            else better = d < bestD;
            if (better) {
                bestR = r;
                bestD = d;
            }
        }
    }
    cout << bestR << " " << bestD << "\n";
    return 0;
}
