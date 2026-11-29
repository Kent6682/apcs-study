#include <iostream>
using namespace std;

int main() {
    int x;
    cin >> x;
    bool even = (x % 2 == 0);       // bool 只有兩個值：true 和 false
    bool big = (x > 100);
    cout << even << " " << big << "\n";     // true 印成 1，false 印成 0
    cout << (even && big) << " " << (even || big) << " " << !even << "\n";
    return 0;
}
