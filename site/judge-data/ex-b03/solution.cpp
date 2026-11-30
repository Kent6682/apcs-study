#include <iostream>
using namespace std;

int main() {
    int k;
    cin >> k;
    cin.get();
    k = (k % 26 + 26) % 26;
    char c;
    while (cin.get(c)) {
        if (c >= 'a' && c <= 'z') c = (c - 'a' + k) % 26 + 'a';
        else if (c >= 'A' && c <= 'Z') c = (c - 'A' + k) % 26 + 'A';
        cout << c;
    }
    return 0;
}
