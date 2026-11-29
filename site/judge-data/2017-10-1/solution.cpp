#include <iostream>
using namespace std;

int main() {
    int a, b, r;
    cin >> a >> b >> r;
    bool x = (a != 0);   // 不是 0 就當成「真」
    bool y = (b != 0);
    bool want = (r != 0);

    bool any = false;
    if ((x && y) == want) {
        cout << "AND\n";
        any = true;
    }
    if ((x || y) == want) {
        cout << "OR\n";
        any = true;
    }
    if ((x != y) == want) {   // 兩個不一樣才是真，就是 XOR
        cout << "XOR\n";
        any = true;
    }
    if (!any) cout << "IMPOSSIBLE\n";
    return 0;
}
