#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int x = 0;
    for (int i = 0; i < n; i++) {
        int v;
        cin >> v;
        x ^= v;                 // 和 x = x ^ v 一樣
    }
    cout << x << "\n";          // 出現兩次的都抵消了，剩下只出現一次的
    return 0;
}
