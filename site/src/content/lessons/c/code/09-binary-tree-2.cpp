#include <iostream>
#include <algorithm>
using namespace std;

int L[100], R[100];
bool isChild[100];

int height(int u) {                        // 從 u 往下最長的路上有幾個節點
    if (u == 0) return 0;
    return 1 + max(height(L[u]), height(R[u]));
}

int countNodes(int u) {
    if (u == 0) return 0;
    return 1 + countNodes(L[u]) + countNodes(R[u]);
}

int leaves(int u) {
    if (u == 0) return 0;
    if (L[u] == 0 && R[u] == 0) return 1;  // 沒有子節點：是葉子
    return leaves(L[u]) + leaves(R[u]);
}

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        cin >> L[i] >> R[i];
        isChild[L[i]] = true;              // 有人的子節點，就不是根
        isChild[R[i]] = true;
    }
    int root = 0;
    for (int i = 1; i <= n; i++) {
        if (!isChild[i]) root = i;         // 不是任何人的子節點：根
    }
    cout << "根是 " << root << "\n";
    cout << "高度 " << height(root) << "，節點 " << countNodes(root) << " 個，葉子 " << leaves(root) << " 個\n";
    return 0;
}
