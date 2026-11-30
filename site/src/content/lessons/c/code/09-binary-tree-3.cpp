#include <iostream>
#include <queue>
using namespace std;

int L[100], R[100];

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) cin >> L[i] >> R[i];
    queue<int> q;                          // 一層一層走：就是 BFS
    q.push(1);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        cout << u << " ";
        if (L[u] != 0) q.push(L[u]);
        if (R[u] != 0) q.push(R[u]);
    }
    cout << "\n";
    return 0;
}
