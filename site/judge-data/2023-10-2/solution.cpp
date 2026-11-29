#include <iostream>
using namespace std;

int n, m;
int card[20][40];   // -1 代表這一格的牌已經拿走了

int main() {
    cin >> n >> m;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> card[i][j];

    int score = 0;
    bool changed = true;
    // 一直重複掃整張表，直到某一輪完全沒有牌可以拿走
    while (changed) {
        changed = false;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                if (card[i][j] < 0) continue;

                // 往右找同一列第一張還在的牌
                int c = j + 1;
                while (c < m && card[i][c] < 0) c++;
                if (c < m && card[i][c] == card[i][j]) {
                    score += card[i][j];
                    card[i][j] = card[i][c] = -1;
                    changed = true;
                    continue;
                }

                // 往下找同一欄第一張還在的牌
                int r = i + 1;
                while (r < n && card[r][j] < 0) r++;
                if (r < n && card[r][j] == card[i][j]) {
                    score += card[i][j];
                    card[i][j] = card[r][j] = -1;
                    changed = true;
                }
            }
        }
    }

    cout << score << "\n";
    return 0;
}
