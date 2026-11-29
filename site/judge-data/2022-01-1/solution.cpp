#include <iostream>
using namespace std;

int main() {
    int n, d;
    cin >> n >> d;

    int price;
    cin >> price;
    bool holding = true;   // 手上有沒有股票。第一個時間點一定買進
    int last = price;      // 手上有股票時是買進的價格，沒有時是上一次賣出的價格
    int profit = 0;

    for (int i = 1; i < n; i++) {
        cin >> price;
        if (holding && price >= last + d) {
            // 漲得夠多，賣出
            profit += price - last;
            holding = false;
            last = price;
        } else if (!holding && price <= last - d) {
            // 跌得夠多，買進
            holding = true;
            last = price;
        }
    }

    // 最後手上還有股票的話不算，所以什麼都不用做
    cout << profit << "\n";
    return 0;
}
