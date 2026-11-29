#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int m, n;
    cin >> m >> n;
    vector<string> colour(n);   // 數字太大，當成字串讀
    for (auto& s : colour) cin >> s;

    // 把顏色換成 0、1、2、… 的編號
    vector<string> kinds = colour;
    sort(kinds.begin(), kinds.end());
    kinds.erase(unique(kinds.begin(), kinds.end()), kinds.end());
    vector<int> id(n);
    for (int i = 0; i < n; i++)
        id[i] = lower_bound(kinds.begin(), kinds.end(), colour[i]) - kinds.begin();

    vector<int> cnt(kinds.size(), 0);   // 目前的區間裡，每種顏色有幾個
    int different = 0;                  // 目前的區間裡有幾種顏色
    int answer = 0;
    for (int i = 0; i < n; i++) {
        if (cnt[id[i]] == 0) different++;       // 右邊加進一格
        cnt[id[i]]++;
        if (i >= m) {                           // 左邊拿掉一格
            cnt[id[i - m]]--;
            if (cnt[id[i - m]] == 0) different--;
        }
        if (i >= m - 1 && different == m) answer++;
    }

    cout << answer << "\n";
    return 0;
}
