#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    int profit = 0;
    for (int i = 0; i < n; i++) {
        int a;
        cin >> a;

        int price;   // 這位租客每平方公尺的租金
        if (a <= 20) price = 120;
        else if (a <= 49) price = 110;
        else price = 105;

        // 每平方公尺的成本是 100，所以每平方公尺賺 price - 100
        profit += a * (price - 100);
    }

    cout << profit << "\n";
    return 0;
}
