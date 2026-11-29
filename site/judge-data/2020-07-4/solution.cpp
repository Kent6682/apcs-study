#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

const int BIG = 1000000000;
const string LETTERS = "AUCG";

int n, m;
vector<vector<int>> children;
vector<string> rna;
int cost[1001][4];   // cost[v][c]：病毒 v 這個位置填第 c 種字母時，v 底下整棵子樹的最小距離總和

// 算出病毒 v 在第 pos 個位置的 cost
void solve(int v, int pos) {
    for (int c = 0; c < 4; c++) {
        // 已經知道是別的字母，就不能填 c
        if (rna[v][pos] != '@' && rna[v][pos] != LETTERS[c]) cost[v][c] = BIG;
        else cost[v][c] = 0;
    }
    for (int child : children[v]) {
        solve(child, pos);
        int cheapest = min(min(cost[child][0], cost[child][1]), min(cost[child][2], cost[child][3]));
        for (int c = 0; c < 4; c++) {
            if (cost[v][c] >= BIG) continue;
            // 孩子填一樣的字母（距離 0），或是填它自己最便宜的字母（距離 1）
            cost[v][c] += min(cost[child][c], cheapest + 1);
        }
    }
}

int main() {
    cin >> n >> m;
    children.assign(n + 1, vector<int>());
    rna.assign(n + 1, "");
    int root = 0;
    for (int k = 0; k < n; k++) {
        int i, j;
        string s;
        cin >> i >> j >> s;
        rna[i] = s;
        if (i == j) root = i;
        else children[j].push_back(i);
    }

    // 每個位置互不影響，分開算再加起來
    long long total = 0;
    for (int pos = 0; pos < m; pos++) {
        solve(root, pos);
        total += min(min(cost[root][0], cost[root][1]), min(cost[root][2], cost[root][3]));
    }

    cout << total << "\n";
    return 0;
}
