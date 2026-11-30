#include <iostream>
using namespace std;

bool isPrime(int n) {                      // 回傳 bool，需要一個 int 參數
    if (n < 2) return false;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;      // 找到因數，函式馬上結束
    }
    return true;
}

int main() {
    int a, b;
    cin >> a >> b;
    int count = 0;
    for (int x = a; x <= b; x++) {
        if (isPrime(x)) count++;           // 呼叫函式
    }
    cout << a << " 到 " << b << " 之間有 " << count << " 個質數\n";
    return 0;
}
