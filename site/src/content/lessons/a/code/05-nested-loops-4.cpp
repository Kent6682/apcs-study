#include <iostream>
using namespace std;

int main() {
    int s;
    cin >> s;
    int ordered = 0, unordered = 0;

    for (int i = 1; i <= 6; i++) {         // 第一顆骰子
        for (int j = 1; j <= 6; j++) {     // 第二顆骰子
            if (i + j == s) ordered++;
        }
    }

    for (int i = 1; i <= 6; i++) {
        for (int j = i; j <= 6; j++) {     // j 從 i 開始：(2, 5) 和 (5, 2) 只算一次
            if (i + j == s) unordered++;
        }
    }

    cout << "分先後：" << ordered << "\n";
    cout << "不分先後：" << unordered << "\n";
    return 0;
}
