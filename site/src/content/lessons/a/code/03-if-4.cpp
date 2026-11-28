#include <iostream>
using namespace std;

int main() {
    int x;
    cin >> x;
    if (x >= 10 && x <= 20) {
        cout << "在 10 到 20 之間" << "\n";
    } else {
        cout << "不在範圍內" << "\n";
    }
    return 0;
}
