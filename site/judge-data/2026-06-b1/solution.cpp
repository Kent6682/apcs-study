#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<vector<int>> score(n);
    for (int i = 0; i < n; i++) {
        int k;
        cin >> k;
        score[i].resize(k);
        for (int j = 0; j < k; j++) cin >> score[i][j];
    }
    int x, y;   // 要去掉幾個最高的、幾個最低的
    cin >> x >> y;

    int bestId = 0, best = -1;
    for (int i = 0; i < n; i++) {
        sort(score[i].begin(), score[i].end());   // 由小到大
        int k = score[i].size();
        // 最低的 y 個在最前面，最高的 x 個在最後面，留下中間的 y 到 k - x - 1
        int sum = 0;
        for (int j = y; j < k - x; j++) sum += score[i][j];
        int avg = sum / (k - x - y);              // 整數除法，小數直接捨去

        // 只有「更高」才換，同分時留下編號小的
        if (avg > best) {
            best = avg;
            bestId = i + 1;
        }
    }
    cout << bestId << " " << best << "\n";
    return 0;
}
