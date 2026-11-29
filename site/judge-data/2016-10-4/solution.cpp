#include <iostream>
#include <string>
using namespace std;

int main() {
    int count[9];
    string result[9][5];
    for (int i = 0; i < 9; i++) {
        cin >> count[i];
        for (int j = 0; j < count[i]; j++) cin >> result[i][j];
    }
    int b;
    cin >> b;

    bool base[4] = {false, false, false, false};   // base[1..3]：一、二、三壘上有沒有人
    int score = 0, outs = 0;

    // 第 round 輪，九位球員依序打擊
    for (int round = 0; round < 5; round++) {
        for (int i = 0; i < 9; i++) {
            if (round >= count[i]) continue;
            string r = result[i][round];

            if (r == "FO" || r == "GO" || r == "SO") {
                outs++;
                if (outs == b) {
                    cout << score << "\n";
                    return 0;
                }
                if (outs % 3 == 0) base[1] = base[2] = base[3] = false;   // 三出局，壘上清空
            } else {
                int k = (r == "HR") ? 4 : r[0] - '0';   // 前進幾個壘包
                // 壘上的人從三壘開始往前移，超過三壘就是回到本壘得分
                for (int p = 3; p >= 1; p--) {
                    if (!base[p]) continue;
                    base[p] = false;
                    if (p + k >= 4) score++;
                    else base[p + k] = true;
                }
                // 擊球員
                if (k == 4) score++;
                else base[k] = true;
            }
        }
    }
    return 0;
}
