#include <iostream>
#include <stack>
#include <string>
using namespace std;

int R, C;
string g[100];
int dist[100][100];
int dr[4] = {-1, 1, 0, 0};
int dc[4] = {0, 0, -1, 1};

int main() {
    // 和 BFS 一模一樣，只是把 queue 換成 stack，算出來的步數卻不是最少
    cin >> R >> C;
    for (int r = 0; r < R; r++) cin >> g[r];
    int sr = 0, sc = 0, gr = 0, gc = 0;
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            dist[r][c] = -1;
            if (g[r][c] == 'S') { sr = r; sc = c; }
            if (g[r][c] == 'G') { gr = r; gc = c; }
        }
    }

    stack<pair<int, int>> st;
    dist[sr][sc] = 0;
    st.push({sr, sc});
    while (!st.empty()) {
        auto [r, c] = st.top();
        st.pop();
        for (int d = 0; d < 4; d++) {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
            if (g[nr][nc] == '#' || dist[nr][nc] != -1) continue;
            dist[nr][nc] = dist[r][c] + 1;
            st.push({nr, nc});
        }
    }
    cout << "到 G 要 " << dist[gr][gc] << " 步\n";
    return 0;
}
