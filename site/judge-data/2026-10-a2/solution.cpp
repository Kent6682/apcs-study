#include <iostream>
using namespace std;

int main() {
    int n, d;
    cin >> n >> d;

    int pay = 0, speed = 0;      // 目前聘到的人：酬勞總和、一天總共能處理幾份
    int bestK = 0, bestProfit = 0;

    for (int k = 1; k <= n; k++) {
        int s, w;
        cin >> s >> w;
        pay += s;
        speed += w;

        int days = (d + speed - 1) / speed;   // 不滿一天也算一天
        int price;                            // 每份文件收多少錢
        if (days == 1) price = 50;
        else if (days == 2) price = 40;
        else if (days == 3) price = 30;
        else if (days == 4) price = 20;
        else price = 10;

        int profit = d * price - pay;
        // 只有「更多」才換，一樣多的時候就會留下人數比較少的那個
        if (k == 1 || profit > bestProfit) {
            bestK = k;
            bestProfit = profit;
        }
    }

    cout << bestK << " " << bestProfit << "\n";
    return 0;
}
