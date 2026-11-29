#include <iostream>
#include <string>
#include <vector>
using namespace std;

int R, C;
bool used[30][50];   // 倉庫的每一格有沒有被佔用

// 每種貨物用幾列字串畫出來，'#' 是有東西的格子，第一列是最上面
vector<string> shapeOf(char type) {
    if (type == 'A') return {"#", "#", "#", "#"};
    if (type == 'B') return {"###"};
    if (type == 'C') return {"##", "##"};
    if (type == 'D') return {"..#", "###"};
    return {".#", "##", "##"};   // E
}

// 把貨物的左上角放在第 top 列、第 left 欄，會不會超出倉庫或撞到別的貨物
bool fits(const vector<string>& shape, int top, int left) {
    for (size_t i = 0; i < shape.size(); i++) {
        for (size_t j = 0; j < shape[i].size(); j++) {
            if (shape[i][j] != '#') continue;
            int r = top + (int)i, c = left + (int)j;
            if (r < 0 || r >= R || c < 0 || c >= C) return false;
            if (used[r][c]) return false;
        }
    }
    return true;
}

int main() {
    int n;
    cin >> R >> C >> n;

    int filled = 0, discarded = 0;
    for (int k = 0; k < n; k++) {
        char type;
        int y;
        cin >> type >> y;
        vector<string> shape = shapeOf(type);
        int width = (int)shape[0].size();

        int left = C - width;   // 從最右邊進倉庫
        if (!fits(shape, y, left)) {
            discarded++;        // 連門口都放不下
            continue;
        }
        // 一格一格往左推，直到下一格放不下為止
        while (fits(shape, y, left - 1)) left--;

        for (size_t i = 0; i < shape.size(); i++)
            for (size_t j = 0; j < shape[i].size(); j++)
                if (shape[i][j] == '#') {
                    used[y + (int)i][left + (int)j] = true;
                    filled++;
                }
    }

    cout << R * C - filled << " " << discarded << "\n";
    return 0;
}
