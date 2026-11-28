#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric>
using namespace std;

struct Edge {
    int w, a, b;
};

vector<int> parent;

int find(int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];   // 路徑壓縮
        x = parent[x];
    }
    return x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<Edge> edges;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            int d;
            cin >> d;
            if (i < j) edges.push_back({d, i, j});
        }
    }
    sort(edges.begin(), edges.end(), [](const Edge& x, const Edge& y) { return x.w < y.w; });

    parent.resize(n);
    iota(parent.begin(), parent.end(), 0);
    int groups = n;

    // 從最短的距離開始，把兩端併成同一組，直到剩下 k 組。
    // 接下來第一條「兩端不同組」的距離就是答案。
    for (const Edge& e : edges) {
        int ra = find(e.a), rb = find(e.b);
        if (ra == rb) continue;
        if (groups == k) {
            cout << e.w << "\n";
            return 0;
        }
        parent[ra] = rb;
        groups--;
    }
    return 0;
}
