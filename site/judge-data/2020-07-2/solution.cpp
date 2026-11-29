#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;

    // 每顆骰子記三個面：上、前、右。另外三面是它們的對面，點數加起來是 7
    int top[21], front[21], side[21];   // side：朝右的那一面
    for (int i = 1; i <= n; i++) {
        top[i] = 1;
        front[i] = 4;
        side[i] = 2;
    }

    for (int k = 0; k < m; k++) {
        int a, b;
        cin >> a >> b;
        if (b == -1) {
            // 向前滾：原本在後面的轉到上面，原本在上面的轉到前面
            int oldTop = top[a];
            top[a] = 7 - front[a];
            front[a] = oldTop;
        } else if (b == -2) {
            // 向右滾：原本在左邊的轉到上面，原本在上面的轉到右邊
            int oldTop = top[a];
            top[a] = 7 - side[a];
            side[a] = oldTop;
        } else {
            // 交換兩顆骰子的位置：三個面一起換
            swap(top[a], top[b]);
            swap(front[a], front[b]);
            swap(side[a], side[b]);
        }
    }

    for (int i = 1; i <= n; i++) cout << top[i] << (i < n ? " " : "\n");
    return 0;
}
