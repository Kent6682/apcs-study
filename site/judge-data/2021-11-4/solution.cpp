#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<vector<int>> adj(n);
    for (int i = 0; i < m; i++) {
        int x, y;
        cin >> x >> y;
        adj[x].push_back(y);
        adj[y].push_back(x);
    }

    // 先用組長手上的名單，把每個人標上「第幾塊」和「這一塊裡的哪一邊」
    // 同一塊裡，兩個人的 side 相同就一定同組，不同就一定不同組
    vector<int> block(n, -1), side(n, 0);
    int blocks = 0;
    for (int s = 0; s < n; s++) {
        if (block[s] != -1) continue;
        block[s] = blocks;
        queue<int> todo;
        todo.push(s);
        while (!todo.empty()) {
            int u = todo.front();
            todo.pop();
            for (int v : adj[u]) {
                if (block[v] != -1) continue;
                block[v] = blocks;
                side[v] = 1 - side[u];
                todo.push(v);
            }
        }
        blocks++;
    }

    int p, k;
    cin >> p >> k;

    // 每個調查員只牽涉到最多 2k 塊。這些陣列以「塊」為索引，用完就還原
    vector<int> local(blocks, -1);          // 這一塊在這次檢查裡的小編號
    vector<int> used;                        // 這次用到哪些塊

    for (int who = 1; who <= p; who++) {
        vector<int> a(k), b(k), rel(k);      // 小圖的邊：兩塊的編號，以及兩塊「要不要一起翻面」
        bool bad = false;
        used.clear();
        int nodes = 0;
        for (int i = 0; i < k; i++) {
            int x, y;
            cin >> x >> y;
            if (block[x] == block[y]) {
                // 同一塊：兩人的關係已經確定了，直接看有沒有矛盾
                if (side[x] == side[y]) bad = true;
                a[i] = b[i] = -1;
                continue;
            }
            for (int z : {x, y}) {
                if (local[block[z]] == -1) {
                    local[block[z]] = nodes++;
                    used.push_back(block[z]);
                }
            }
            a[i] = local[block[x]];
            b[i] = local[block[y]];
            // x 和 y 要不同組。如果兩人的 side 一樣，兩塊就必須一塊翻、一塊不翻（rel = 1）；
            // 如果 side 不一樣，兩塊就必須同時翻或同時不翻（rel = 0）
            rel[i] = (side[x] == side[y]) ? 1 : 0;
        }

        if (!bad) {
            // 在小圖上再檢查一次：每一塊決定翻或不翻，看能不能滿足所有的邊
            vector<vector<pair<int, int>>> g(nodes);
            for (int i = 0; i < k; i++) {
                if (a[i] == -1) continue;
                g[a[i]].push_back({b[i], rel[i]});
                g[b[i]].push_back({a[i], rel[i]});
            }
            vector<int> flip(nodes, -1);
            for (int s = 0; s < nodes && !bad; s++) {
                if (flip[s] != -1) continue;
                flip[s] = 0;
                queue<int> todo;
                todo.push(s);
                while (!todo.empty() && !bad) {
                    int u = todo.front();
                    todo.pop();
                    for (auto& e : g[u]) {
                        int want = flip[u] ^ e.second;
                        if (flip[e.first] == -1) {
                            flip[e.first] = want;
                            todo.push(e.first);
                        } else if (flip[e.first] != want) {
                            bad = true;
                            break;
                        }
                    }
                }
            }
        }

        for (int blk : used) local[blk] = -1;   // 還原，給下一位調查員用
        if (bad) cout << who << "\n";
    }
    return 0;
}
