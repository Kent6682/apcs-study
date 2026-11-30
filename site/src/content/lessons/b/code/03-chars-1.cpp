#include <iostream>
using namespace std;

int main() {
    char c = 'A';                              // 字元用單引號
    cout << c << "\n";
    cout << (int)c << "\n";                    // A 在電腦裡存成 65
    cout << (char)(c + 2) << "\n";             // 65 + 2 = 67，是 C
    cout << (int)'a' << " " << (int)'0' << "\n";
    return 0;
}
