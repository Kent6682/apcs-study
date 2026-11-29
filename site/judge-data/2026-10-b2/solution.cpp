#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int R, C, K;
    cin >> R >> C >> K;
    vector<string> board(R, string(C, ' '));               // 每一格實際放的字母，空白代表沒放
    vector<vector<bool>> isEnd(R, vector<bool>(C, false));  // 這一格是不是某個單字的頭或尾

    for (int q = 0; q < K; q++) {
        int r, c, d;
        string w;
        cin >> r >> c >> d >> w;
        r--;
        c--;
        int dr = (d == 1) ? 1 : 0;   // 垂直：每個字母往下一列
        int dc = (d == 0) ? 1 : 0;   // 水平：每個字母往右一欄
        int len = w.size();

        // 第一遍只檢查，不動盤面
        bool ok = true;
        for (int i = 0; i < len; i++) {
            int rr = r + dr * i, cc = c + dc * i;
            if (rr >= R || cc >= C) {                         // 超出盤面
                ok = false;
                break;
            }
            if (board[rr][cc] != ' ' && board[rr][cc] != w[i]) {   // 和已經放的字母不同
                ok = false;
                break;
            }
        }
        if (!ok) continue;

        // 確定放得下，第二遍才真的放
        for (int i = 0; i < len; i++) board[r + dr * i][c + dc * i] = w[i];
        isEnd[r][c] = true;
        isEnd[r + dr * (len - 1)][c + dc * (len - 1)] = true;
    }

    for (int i = 0; i < R; i++) {
        for (int j = 0; j < C; j++) {
            if (board[i][j] == ' ') cout << '*';
            else if (isEnd[i][j]) cout << board[i][j];
            else cout << '_';
        }
        cout << "\n";
    }
    return 0;
}
