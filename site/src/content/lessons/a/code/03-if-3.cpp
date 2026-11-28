#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;
    if (t >= 28) {
        cout << "熱" << "\n";
    } else if (t >= 18) {
        cout << "舒服" << "\n";
    } else {
        cout << "冷" << "\n";
    }
    return 0;
}
