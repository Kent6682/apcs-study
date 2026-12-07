#include <bits/stdc++.h>
using namespace std;

int main() {
    cout << max(3, 8) << ' ' << min({4, 2, 9}) << ' ' << abs(-5) << '\n';

    map<string, int> cnt; // Python 的 dict，但 key 會由小到大排好
    for (string w : {"b", "a", "b"}) cnt[w]++;
    for (auto& [k, c] : cnt) cout << k << ':' << c << ' ';
    cout << '\n';

    set<int> s = {5, 1, 5, 3}; // 不重複、由小到大
    cout << s.size() << ' ' << *s.begin() << '\n';

    pair<int, int> p = {2, 7};
    cout << p.first + p.second << '\n';
}
