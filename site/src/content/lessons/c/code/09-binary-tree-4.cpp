#include <iostream>
using namespace std;

int L[100], R[100];

void preorder(int u) {
    if (u == 0) return;
    cout << u << " ";
    preorder(L[u]);
    preorder(R[u]);
}

int main() {
    // 想印出整棵樹的前序，結果只印出 1
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) cin >> L[i] >> R[i];
    preorder(1);
    cout << "\n";
    return 0;
}
