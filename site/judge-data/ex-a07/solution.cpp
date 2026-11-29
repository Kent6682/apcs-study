#include <iostream>
using namespace std;

int main() {
    int s, q;
    cin >> s >> q;
    for (int i = 0; i < q; i++) {
        int t, k;
        cin >> t >> k;
        if (t == 1) s |= 1 << k;
        else if (t == 2) s &= ~(1 << k);
        else s ^= 1 << k;
    }
    cout << s << "\n" << __builtin_popcount(s) << "\n";
    return 0;
}
