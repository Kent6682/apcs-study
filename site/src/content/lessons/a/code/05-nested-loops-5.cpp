#include <iostream>
using namespace std;

int main() {
    // 想印出 3 列、每列 4 個 #，但只印出了一列。找出原因並修好。
    int i = 1, j = 1;
    while (i <= 3) {
        while (j <= 4) {
            cout << "#";
            j++;
        }
        cout << "\n";
        i++;
    }
    return 0;
}
