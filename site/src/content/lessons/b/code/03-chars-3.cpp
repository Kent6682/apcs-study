#include <iostream>
#include <cctype>
using namespace std;

int main() {
    char c;
    int letters = 0, digits = 0, spaces = 0, others = 0;
    while (cin.get(c)) {           // 一次讀一個字元，空格和換行也讀，讀完就停
        if (c == '\n') continue;
        if (isalpha(c)) letters++;
        else if (isdigit(c)) digits++;
        else if (c == ' ') spaces++;
        else others++;
    }
    cout << "字母 " << letters << "\n";
    cout << "數字 " << digits << "\n";
    cout << "空格 " << spaces << "\n";
    cout << "其他 " << others << "\n";
    return 0;
}
