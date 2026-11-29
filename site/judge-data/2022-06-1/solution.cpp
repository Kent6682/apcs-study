#include <iostream>
using namespace std;

int main() {
    int count[10] = {0};   // count[v]：數字 v 出現幾次
    for (int i = 0; i < 3; i++) {
        int a;
        cin >> a;
        count[a]++;
    }

    // 出現最多次的數字出現了幾次
    int most = 0;
    for (int v = 1; v <= 9; v++)
        if (count[v] > most) most = count[v];
    cout << most;

    // 從 9 往下看，出現過的數字各印一次：這樣就是去掉重複、由大到小
    for (int v = 9; v >= 1; v--)
        if (count[v] > 0) cout << " " << v;
    cout << "\n";
    return 0;
}
