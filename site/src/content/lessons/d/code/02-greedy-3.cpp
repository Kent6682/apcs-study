#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int amount;
    cin >> amount;
    int coins[3] = {4, 3, 1};                      // 由大到小

    int greedy = 0, left = amount;                 // 貪心：每次拿最大、還拿得起的硬幣
    for (int c : coins) {
        greedy += left / c;
        left %= c;
    }

    int best = amount;                             // 試遍所有組合：a 個 4 元、b 個 3 元，剩下用 1 元
    for (int a = 0; a * 4 <= amount; a++)
        for (int b = 0; a * 4 + b * 3 <= amount; b++)
            best = min(best, a + b + (amount - a * 4 - b * 3));

    cout << "貪心：" << greedy << " 枚，最少：" << best << " 枚\n";
    return 0;
}
