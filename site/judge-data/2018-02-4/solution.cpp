#include <iostream>
#include <string>
using namespace std;

// ways[len][c]：長度 len、每一位都不小於 c、由左到右不下降的數字串有幾種
long long ways[20][11];

int main() {
    string s;
    cin >> s;
    int L = s.size();

    for (int c = 1; c <= 10; c++) ways[0][c] = 1;      // 長度 0：什麼都不放，1 種
    for (int len = 1; len <= L; len++) {
        ways[len][10] = 0;                             // 沒有比 9 大的數字
        for (int c = 9; c >= 1; c--)
            ways[len][c] = ways[len][c + 1] + ways[len - 1][c];   // 第一位大於 c，或第一位就是 c
    }

    long long answer = 0;

    // 位數比 N 少的階梯數字：第一位至少是 1
    for (int len = 1; len < L; len++) answer += ways[len][1];

    // 位數和 N 一樣的：由左到右，看第一個「比 N 小」的位置在哪裡
    int prev = 1;           // 這一位最小可以放多少
    bool isStair = true;    // N 自己是不是階梯數字
    for (int i = 0; i < L; i++) {
        int d = s[i] - '0';
        // 這一位放 c（prev <= c < d），前面都和 N 一樣，後面 L - i - 1 位隨意（不小於 c）
        for (int c = prev; c < d; c++) answer += ways[L - i - 1][c];
        if (d < prev) {     // N 的這一位比前一位小，前面都和 N 一樣的數不可能是階梯數字
            isStair = false;
            break;
        }
        prev = d;
    }
    if (isStair) answer++;

    cout << answer << "\n";
    return 0;
}
