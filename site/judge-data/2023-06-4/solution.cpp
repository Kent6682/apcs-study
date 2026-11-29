#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, k;
    cin >> n >> m >> k;

    vector<bool> have(m, false);   // 每種鑰匙有沒有拿到
    queue<int> fresh;              // 剛拿到、還沒處理的鑰匙
    int t;
    cin >> t;
    for (int i = 0; i < t; i++) {
        int x;
        cin >> x;
        if (!have[x]) {
            have[x] = true;
            fresh.push(x);
        }
    }

    vector<vector<int>> opens(m);      // opens[x]：需要鑰匙 x 的寶盒有哪些
    vector<int> missing(n, k);         // 每個寶盒還缺幾把鑰匙
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < k; j++) {
            int x;
            cin >> x;
            opens[x].push_back(i);
        }
    }
    vector<vector<int>> inside(n, vector<int>(k));   // 每個寶盒裡的鑰匙
    for (int i = 0; i < n; i++)
        for (int j = 0; j < k; j++) cin >> inside[i][j];

    int opened = 0;
    while (!fresh.empty()) {
        int x = fresh.front();
        fresh.pop();
        // 拿到鑰匙 x 之後，需要它的寶盒都少缺一把
        for (int box : opens[x]) {
            missing[box]--;
            if (missing[box] == 0) {   // 鑰匙湊齊了，打開
                opened++;
                for (int y : inside[box]) {
                    if (!have[y]) {
                        have[y] = true;
                        fresh.push(y);
                    }
                }
            }
        }
    }

    cout << opened << "\n";
    return 0;
}
