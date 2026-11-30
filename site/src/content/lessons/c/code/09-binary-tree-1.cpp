#include <iostream>
using namespace std;

int L[100], R[100];                        // 左、右子節點的編號，0 代表沒有

void preorder(int u) {
    if (u == 0) return;                    // 沒有這個節點：什麼都不做
    cout << u << " ";                      // 先印自己
    preorder(L[u]);                        // 再走左子樹
    preorder(R[u]);                        // 最後走右子樹
}

void inorder(int u) {
    if (u == 0) return;
    inorder(L[u]);
    cout << u << " ";
    inorder(R[u]);
}

void postorder(int u) {
    if (u == 0) return;
    postorder(L[u]);
    postorder(R[u]);
    cout << u << " ";
}

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) cin >> L[i] >> R[i];
    cout << "前序："; preorder(1); cout << "\n";
    cout << "中序："; inorder(1); cout << "\n";
    cout << "後序："; postorder(1); cout << "\n";
    return 0;
}
