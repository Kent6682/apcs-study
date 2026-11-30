#include <iostream>
#include <vector>
using namespace std;

int L[1001], R[1001];
vector<int> preOrder, inOrder, postOrder;

void walk(int u) {
    if (u == 0) return;
    preOrder.push_back(u);
    walk(L[u]);
    inOrder.push_back(u);
    walk(R[u]);
    postOrder.push_back(u);
}

void print(const vector<int>& v) {
    for (size_t i = 0; i < v.size(); i++) {
        if (i > 0) cout << " ";
        cout << v[i];
    }
    cout << "\n";
}

int main() {
    int n;
    cin >> n;
    vector<bool> isChild(n + 1, false);
    for (int i = 1; i <= n; i++) {
        cin >> L[i] >> R[i];
        isChild[L[i]] = true;
        isChild[R[i]] = true;
    }
    int root = 1;
    for (int i = 1; i <= n; i++)
        if (!isChild[i]) root = i;
    walk(root);
    print(preOrder);
    print(inOrder);
    print(postOrder);
    return 0;
}
