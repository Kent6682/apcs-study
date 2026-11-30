#include <iostream>
using namespace std;

void addOneCopy(int x) {                   // x 是複製品
    x++;
}

void addOneRef(int& x) {                   // x 就是呼叫時傳進來的那個變數
    x++;
}

void swapTwo(int& a, int& b) {
    int t = a;
    a = b;
    b = t;
}

int main() {
    int n = 5;
    addOneCopy(n);
    cout << n << "\n";
    addOneRef(n);
    cout << n << "\n";
    int p = 1, q = 2;
    swapTwo(p, q);
    cout << p << " " << q << "\n";
    return 0;
}
