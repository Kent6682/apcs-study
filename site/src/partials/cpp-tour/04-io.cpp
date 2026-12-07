#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x; // 空白和換行都只是分隔，數字分在幾行都一樣
        sum += x;
    }
    string w;
    cin >> w; // 讀一個詞，遇到空白就停

    cout << sum << ' ' << w << '\n';
    cout << fixed << setprecision(2) << sum / 7.0 << '\n';
}
