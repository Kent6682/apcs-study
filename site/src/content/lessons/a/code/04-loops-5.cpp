#include <iostream>
using namespace std;

int main() {
    // 想印出 1 2 3 4 5，找出兩個錯誤並修好
    int i = 1;
    while (i < 5); {
        cout << i << " ";
        i++;
    }
    cout << "\n";
    return 0;
}
