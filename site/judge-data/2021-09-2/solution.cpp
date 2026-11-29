#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> r(k), c(k), s(k), t(k);
    for (int i = 0; i < k; i++) cin >> r[i] >> c[i] >> s[i] >> t[i];

    vector<bool> alive(k, true);
    vector<vector<bool>> bomb(n, vector<bool>(m, false));
    int left = k;   // 還在棋盤上的魔王數量

    while (left > 0) {
        // 一、每個魔王先在腳下放炸彈
        for (int i = 0; i < k; i++)
            if (alive[i]) bomb[r[i]][c[i]] = true;

        // 二、所有魔王一起移動，走出棋盤的就消失
        for (int i = 0; i < k; i++) {
            if (!alive[i]) continue;
            r[i] += s[i];
            c[i] += t[i];
            if (r[i] < 0 || r[i] >= n || c[i] < 0 || c[i] >= m) {
                alive[i] = false;
                left--;
            }
        }

        // 三、踩到炸彈的魔王消失。先全部判斷完，再把被引爆的炸彈清掉，
        //     這樣同時踩到同一顆炸彈的魔王才會一起消失
        vector<int> blown;
        for (int i = 0; i < k; i++) {
            if (alive[i] && bomb[r[i]][c[i]]) blown.push_back(i);
        }
        for (int i : blown) {
            alive[i] = false;
            left--;
            bomb[r[i]][c[i]] = false;
        }
    }

    int cells = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            if (bomb[i][j]) cells++;
    cout << cells << "\n";
    return 0;
}
