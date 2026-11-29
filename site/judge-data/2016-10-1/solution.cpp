#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;

    // 把三個數由小到大排好，c 是最長的邊
    if (a > b) swap(a, b);
    if (b > c) swap(b, c);
    if (a > b) swap(a, b);

    cout << a << " " << b << " " << c << "\n";

    if (a + b <= c) cout << "No\n";
    else if (a * a + b * b < c * c) cout << "Obtuse\n";
    else if (a * a + b * b == c * c) cout << "Right\n";
    else cout << "Acute\n";
    return 0;
}
