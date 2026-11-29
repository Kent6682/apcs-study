#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

vector<vector<int>> children;
long long total = 0;   // 所有節點的高度總和

// 回傳節點 v 的高度，順便把它加進 total
int height(int v) {
    int h = 0;
    for (int c : children[v]) h = max(h, height(c) + 1);
    total += h;
    return h;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    children.assign(n + 1, vector<int>());
    vector<bool> hasParent(n + 1, false);
    for (int i = 1; i <= n; i++) {
        int k;
        cin >> k;
        for (int j = 0; j < k; j++) {
            int c;
            cin >> c;
            children[i].push_back(c);
            hasParent[c] = true;
        }
    }

    int root = 1;
    while (hasParent[root]) root++;   // 沒有父節點的就是根

    height(root);
    cout << root << "\n" << total << "\n";
    return 0;
}
