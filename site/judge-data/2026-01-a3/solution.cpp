#include <iostream>
using namespace std;

// x 贏 y 嗎？0 是石頭、2 是剪刀、5 是布
bool beats(int x, int y) {
    return (x == 0 && y == 2) || (x == 2 && y == 5) || (x == 5 && y == 0);
}

// 出這個拳時，贏了加幾分（輸了就扣一樣多）
int points(int x) {
    if (x == 2) return 2;   // 剪刀是 2 分
    return 1;               // 石頭和布是 1 分
}

int main() {
    int n;
    cin >> n;

    int scoreA = 0, scoreB = 0;
    for (int i = 0; i < n; i++) {
        int a, b;
        cin >> a >> b;

        if (a == b) {
            // 平手只有兩個人都出剪刀時要扣分
            if (a == 2) {
                scoreA -= 2;
                scoreB -= 2;
            }
        } else if (beats(a, b)) {
            scoreA += points(a);   // 加減幾分看的是自己出的拳
            scoreB -= points(b);
        } else {
            scoreA -= points(a);
            scoreB += points(b);
        }
    }

    cout << scoreA << " " << scoreB << "\n";
    return 0;
}
