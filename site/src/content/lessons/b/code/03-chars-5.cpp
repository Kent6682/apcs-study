#include <iostream>
using namespace std;

int main() {
    int k;
    cin >> k;
    cin.get();                                 // 丟掉 k 後面的換行
    char c;
    while (cin.get(c)) {
        if (c >= 'a' && c <= 'z') c = (c - 'a' + k) % 26 + 'a';   // 超過 z 就繞回 a
        cout << c;
    }
    return 0;
}
