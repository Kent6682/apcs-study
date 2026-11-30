#include <iostream>
#include <vector>
#include <tuple>
#include <algorithm>
using namespace std;

vector<int> parent, sz;

int findRoot(int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

bool unite(int a, int b) {
    a = findRoot(a);
    b = findRoot(b);
    if (a == b) return false;
    if (sz[a] < sz[b]) swap(a, b);
    parent[b] = a;
    sz[a] += sz[b];
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<tuple<long long, int, int>> roads(m);
    for (auto& [w, a, b] : roads) cin >> a >> b >> w;
    sort(roads.begin(), roads.end());
    parent.resize(n + 1);
    sz.assign(n + 1, 1);
    for (int i = 1; i <= n; i++) parent[i] = i;
    long long total = 0;
    int built = 0;
    for (auto [w, a, b] : roads) {
        if (unite(a, b)) {
            total += w;
            built++;
        }
    }
    cout << (built == n - 1 ? total : -1) << "\n";
    return 0;
}
