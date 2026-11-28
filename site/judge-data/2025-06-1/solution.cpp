#include <iostream>
using namespace std;

int main() {
    int k, x1, y1, x2, y2;
    cin >> k >> x1 >> y1 >> x2 >> y2;

    int pos = 0;
    int life = k;
    while (life > 0) {
        pos += life;                        // 跳的格數 = 目前生命值
        if (pos % x1 == 0) life -= y1;      // 兩個檢查各自獨立
        if (pos % x2 == 0) life -= y2;
    }
    cout << pos << "\n";
    return 0;
}
