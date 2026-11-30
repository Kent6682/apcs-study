#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int n;
vector<int> adj[100];
int dist[100];

int farthest(int s) {                      // 從 s 出發做 BFS，回傳最遠的點
    for (int u = 1; u <= n; u++) dist[u] = -1;
    queue<int> q;
    dist[s] = 0;
    q.push(s);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int v : adj[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    int best = s;
    for (int u = 1; u <= n; u++) {
        if (dist[u] > dist[best]) best = u;
    }
    return best;
}

int main() {
    cin >> n;
    for (int i = 0; i < n - 1; i++) {
        int a, b;
        cin >> a >> b;
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    int a = farthest(1);                   // 離 1 最遠的點，一定是直徑的一端
    int b = farthest(a);                   // 離 a 最遠的點，是直徑的另一端
    cout << "直徑 " << dist[b] << "：從 " << a << " 到 " << b << "\n";
    return 0;
}
