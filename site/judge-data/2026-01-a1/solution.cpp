#include <iostream>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;

    int sum = 0, biggest = 0;
    for (int i = 0; i < n; i++) {
        int c;
        cin >> c;
        sum += c;
        if (c > biggest) biggest = c;
    }

    // 老師留下最多的那一包（只留一包），其餘的混在一起分
    int rest = sum - biggest;
    int each = rest / m;     // 每人拿幾顆
    int left = rest % m;     // 分完剩幾顆

    // 剩下的超過人數的一半時，改成「還差幾顆就能每人再多拿一顆」。
    // 兩邊同乘 2 來比，避免 m 是奇數時 m / 2 被捨去小數。
    if (left * 2 > m) left = m - left;

    cout << biggest << " " << each << " " << left << "\n";
    return 0;
}
