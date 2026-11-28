#include <iostream>
using namespace std;

int main() {
    int s;
    cin >> s;
    if (s >= 90) cout << 5 << "\n";
    else if (s >= 70) cout << 4 << "\n";
    else if (s >= 50) cout << 3 << "\n";
    else if (s >= 30) cout << 2 << "\n";
    else cout << 1 << "\n";
    return 0;
}
