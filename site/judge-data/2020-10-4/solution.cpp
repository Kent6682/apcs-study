#include <iostream>
#include <vector>
using namespace std;

int size_;
vector<int> tree;   // 樹狀陣列：記錄哪些位置已經「標記」了

// 把位置 pos 標記起來
void mark(int pos) {
    for (; pos <= size_; pos += pos & (-pos)) tree[pos]++;
}

// 位置 1 到 pos 之間有幾個標記
int countUpTo(int pos) {
    int sum = 0;
    for (; pos > 0; pos -= pos & (-pos)) sum += tree[pos];
    return sum;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    size_ = 2 * n;
    tree.assign(size_ + 1, 0);

    // first[v]、second[v]：數字 v 出現的兩個位置（從 1 開始算）
    vector<int> first(n + 1, 0), second(n + 1, 0);
    for (int pos = 1; pos <= 2 * n; pos++) {
        int v;
        cin >> v;
        if (first[v] == 0) first[v] = pos;
        else second[v] = pos;
    }

    // 從小的數字開始處理。輪到 v 的時候，被標記的位置剛好就是所有比 v 小的數字，
    // 所以只要數 v 的兩個位置之間有幾個標記
    long long total = 0;
    for (int v = 1; v <= n; v++) {
        total += countUpTo(second[v]) - countUpTo(first[v]);
        mark(first[v]);
        mark(second[v]);
    }

    cout << total << "\n";
    return 0;
}
