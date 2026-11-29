#include <iostream>
#include <vector>
using namespace std;

int n;
vector<int> tree;   // 樹狀陣列：記每個位置的數字還在不在

void add(int i, int v) {
    for (; i <= n; i += i & (-i)) tree[i] += v;
}

// 位置 1 到 i 之間還有幾個數字
int count(int i) {
    int total = 0;
    for (; i > 0; i -= i & (-i)) total += tree[i];
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cin >> n;
    vector<int> pos(n + 1);   // pos[v]：數字 v 在排列裡的位置
    for (int i = 1; i <= n; i++) {
        int v;
        cin >> v;
        pos[v] = i;
    }

    tree.assign(n + 1, 0);
    for (int i = 1; i <= n; i++) add(i, 1);

    // 把兩個堆疊想成一條直線：位置在 gap 以前的數字在第一個堆疊，
    // 以後的在第二個堆疊，兩個堆疊的頂端都朝向 gap。
    // 一開始所有數字都在第二個堆疊，所以 gap 在最左邊。
    int gap = 0;
    long long pops = 0;
    for (int v = 1; v <= n; v++) {
        int p = pos[v];
        // 要拿到 v，得先把 v 和 gap 之間還在的數字一個一個搬到另一個堆疊
        int between;
        if (p > gap) between = count(p - 1) - count(gap);
        else between = count(gap) - count(p);
        pops += between + 1;   // 搬走擋路的，再把 v 自己拿出來
        add(p, -1);
        gap = p;               // v 拿走之後，兩個堆疊的頂端就在 v 原本的位置相對
    }
    cout << pops << "\n";
    return 0;
}
