#include <iostream>
#include <vector>
using namespace std;

int main() {
    int g, n;
    cin >> g >> n;
    vector<vector<int>> member(g + 1);     // member[k]：第 k 組有哪些人，k 從 1 開始用
    for (int i = 1; i <= n; i++) {
        int k;
        cin >> k;                          // 第 i 個人在第 k 組
        member[k].push_back(i);
    }
    for (int k = 1; k <= g; k++) {
        cout << "第 " << k << " 組：";
        for (int x : member[k]) cout << x << " ";
        cout << "\n";
    }
    return 0;
}
