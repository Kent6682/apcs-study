#include <iostream>
#include <algorithm>
using namespace std;

int parent[100], sz[100];

int find(int x) {                          // 找 x 所在那一組的代表
    if (parent[x] == x) return x;
    return parent[x] = find(parent[x]);    // 路徑壓縮：直接指向代表，下次就快了
}

bool unite(int a, int b) {                 // 把 a 和 b 所在的兩組合併
    a = find(a);
    b = find(b);
    if (a == b) return false;              // 本來就在同一組
    if (sz[a] < sz[b]) swap(a, b);         // 小的那組接到大的那組下面
    parent[b] = a;
    sz[a] += sz[b];
    return true;
}

int main() {
    int n, q;
    cin >> n >> q;
    for (int i = 1; i <= n; i++) {
        parent[i] = i;                     // 一開始每個人自己一組
        sz[i] = 1;
    }
    int groups = n;
    for (int i = 0; i < q; i++) {
        int t, a, b;
        cin >> t >> a >> b;
        if (t == 1) {
            if (unite(a, b)) groups--;
        } else {
            cout << (find(a) == find(b) ? "yes" : "no") << "\n";
        }
    }
    cout << "共 " << groups << " 組\n";
    return 0;
}
