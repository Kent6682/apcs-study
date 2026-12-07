#include <bits/stdc++.h>
using namespace std;

int main() {
    cout << 7 / 2 << ' ' << 7 % 2 << '\n';
    cout << -7 / 2 << ' ' << -7 % 2 << '\n';

    int x = -7;
    cout << (x % 3 + 3) % 3 << '\n'; // 想要 0 到 2 的餘數時這樣寫
}
