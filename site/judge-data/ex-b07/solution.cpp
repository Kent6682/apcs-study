#include <iostream>
#include <vector>
#include <tuple>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<tuple<int, int, int>> v;
    for (int i = 0; i < n; i++) {
        int id, c, e, m;
        cin >> id >> c >> e >> m;
        v.push_back({-(c + e + m), -m, id});
    }
    sort(v.begin(), v.end());
    for (int i = 0; i < k; i++) {
        cout << get<2>(v[i]) << " " << -get<0>(v[i]) << "\n";
    }
    return 0;
}
