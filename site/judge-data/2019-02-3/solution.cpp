#include <iostream>
#include <string>
using namespace std;

// 從輸入讀出「一個完整的運算式」並算出它的值
long long eval() {
    string token;
    cin >> token;
    if (token == "f") {
        long long x = eval();
        return 2 * x - 3;
    }
    if (token == "g") {
        long long x = eval();
        long long y = eval();
        return 2 * x + y - 7;
    }
    if (token == "h") {
        long long x = eval();
        long long y = eval();
        long long z = eval();
        return 3 * x - 2 * y + z;
    }
    return stoll(token);   // 不是函數名稱，就是一個整數
}

int main() {
    cout << eval() << "\n";
    return 0;
}
