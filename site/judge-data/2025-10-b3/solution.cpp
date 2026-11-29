#include <iostream>
#include <string>
using namespace std;

int main() {
    int n;
    cin >> n;

    int count[1000] = {0};   // count[產地]：這個產地有幾個合法的條碼
    for (int i = 0; i < n; i++) {
        string code;
        cin >> code;

        // 前 12 碼：第 1、3、5… 碼的總和，和第 2、4、6… 碼的總和。
        // 字串的索引從 0 開始，所以第 1 碼是 code[0]。
        int odd = 0, even = 0;
        for (int p = 0; p < 12; p++) {
            int digit = code[p] - '0';
            if (p % 2 == 0) odd += digit;
            else even += digit;
        }
        int check = code[12] - '0';

        // (odd + 3 * even) % 10 加上檢驗碼要是 0 或 10，
        // 也就是全部加起來要是 10 的倍數
        if ((odd + 3 * even + check) % 10 != 0) continue;

        int origin = (code[0] - '0') * 100 + (code[1] - '0') * 10 + (code[2] - '0');
        count[origin]++;
    }

    int best = 0;
    for (int o = 1; o < 1000; o++)
        if (count[o] > count[best]) best = o;

    // 產地要印滿三位數，例如 030 不能印成 30
    cout << best / 100 << best / 10 % 10 << best % 10 << " " << count[best] << "\n";
    return 0;
}
