#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

vector<vector<int>> children;
int best = 0;   // 目前找到的最遠血緣距離

// 回傳從 v 往下最多可以走幾步
int depth(int v) {
    int first = 0, second = 0;   // 往下走的距離裡，最大的和第二大的
    for (int c : children[v]) {
        int d = depth(c) + 1;
        if (d > first) {
            second = first;
            first = d;
        } else if (d > second) {
            second = d;
        }
    }
    best = max(best, first + second);   // 經過 v、往兩個不同的孩子走下去的最長路
    return first;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    children.assign(n, vector<int>());
    vector<bool> hasParent(n, false);
    for (int i = 0; i < n - 1; i++) {
        int a, b;
        cin >> a >> b;
        children[a].push_back(b);
        hasParent[b] = true;
    }

    int root = 0;
    while (hasParent[root]) root++;

    depth(root);
    cout << best << "\n";
    return 0;
}
