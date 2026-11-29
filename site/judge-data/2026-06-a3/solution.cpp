#include <iostream>
using namespace std;

int main() {
    int pb, pm, d, pt;
    cin >> pb >> pm >> d >> pt;
    int n;
    cin >> n;

    int total = 0, tickets = 0;
    for (int day = 0; day < n; day++) {
        int k;
        cin >> k;

        int single = 0;   // 這一天用單程計費要多少錢
        int prev = 0;     // 上一趟搭的是什麼。0 代表今天還沒搭過
        for (int i = 0; i < k; i++) {
            int ride;
            cin >> ride;
            if (ride == 1) single += pb;
            else single += pm;
            // 和上一趟不一樣才有轉乘優惠。每天的第一趟沒有上一趟。
            if (prev != 0 && ride != prev) single -= d;
            prev = ride;
        }

        // 一樣貴的時候選一日票，所以用「小於等於」
        if (pt <= single) {
            total += pt;
            tickets++;
        } else {
            total += single;
        }
    }

    cout << total << " " << tickets << "\n";
    return 0;
}
