#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int h[100];
    for (int i = 0; i < n; i++) cin >> h[i];

    int total = 0;
    for (int i = 0; i < n; i++) {
        if (h[i] != 0) continue;   // 這一片沒壞

        int add;
        if (i == 0) add = h[1];                 // 最左邊：只有右邊的鄰居
        else if (i == n - 1) add = h[n - 2];    // 最右邊：只有左邊的鄰居
        else if (h[i - 1] < h[i + 1]) add = h[i - 1];   // 中間：取比較矮的那一邊
        else add = h[i + 1];
        total += add;
    }

    cout << total << "\n";
    return 0;
}
