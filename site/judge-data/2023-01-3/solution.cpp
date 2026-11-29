#include <algorithm>
#include <iostream>
#include <string>
using namespace std;

string s;
size_t pos = 0;   // 目前讀到運算式的哪個位置

long long product();   // 先宣告，因為 f( ) 的參數裡又是完整的運算式

// 一個數字，或是一個 f( ... )
long long value() {
    if (s[pos] == 'f') {
        pos += 2;   // 跳過 "f("
        long long first = product();
        long long largest = first, smallest = first;
        while (s[pos] == ',') {
            pos++;
            long long x = product();
            largest = max(largest, x);
            smallest = min(smallest, x);
        }
        pos++;      // 跳過 ")"
        return largest - smallest;
    }
    long long number = 0;
    while (pos < s.size() && s[pos] >= '0' && s[pos] <= '9') {
        number = number * 10 + (s[pos] - '0');
        pos++;
    }
    return number;
}

// 用 + 連起來的一串：先算
long long sum() {
    long long total = value();
    while (pos < s.size() && s[pos] == '+') {
        pos++;
        total += value();
    }
    return total;
}

// 用 * 連起來的一串：後算。每一項都是一串加法
long long product() {
    long long total = sum();
    while (pos < s.size() && s[pos] == '*') {
        pos++;
        total *= sum();
    }
    return total;
}

int main() {
    cin >> s;
    cout << product() << "\n";
    return 0;
}
