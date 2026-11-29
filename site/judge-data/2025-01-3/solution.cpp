#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;

int n, far;                    // far：最大的那個數，也就是最大的距離
int cnt[101];                  // cnt[d]：距離 d 還剩幾個沒有用掉
vector<int> pts;               // 目前已經確定的數
vector<vector<int>> answers;   // 找到的每一組解（排序過）

// 試著加入 x：它和每個已經確定的數的距離，都要還有剩。
// 成功就把這些距離扣掉並回傳 true；失敗就什麼都不改，回傳 false。
bool place(int x) {
    vector<int> used;
    bool ok = true;
    for (int p : pts) {
        int d = abs(x - p);
        if (d == 0 || d > 100 || cnt[d] == 0) {
            ok = false;
            break;
        }
        cnt[d]--;
        used.push_back(d);
    }
    if (!ok) {
        for (int d : used) cnt[d]++;   // 把扣掉的加回去
        return false;
    }
    pts.push_back(x);
    return true;
}

// 把 x 拿掉，並把它用掉的距離還回去
void unplace() {
    int x = pts.back();
    pts.pop_back();
    for (int p : pts) cnt[abs(x - p)]++;
}

void search() {
    if ((int)pts.size() == n) {
        vector<int> sorted = pts;
        sort(sorted.begin(), sorted.end());
        answers.push_back(sorted);
        return;
    }
    // 剩下的距離裡最大的那一個，一定是某個還沒確定的數到 0 或到 far 的距離
    int d = 100;
    while (d > 0 && cnt[d] == 0) d--;
    if (d == 0) return;   // 距離已經用完卻還沒湊滿，這條路不通

    if (place(d)) {             // 它離 0 有 d 這麼遠
        search();
        unplace();
    }
    if (far - d != d && place(far - d)) {   // 或是它離 far 有 d 這麼遠
        search();
        unplace();
    }
}

int main() {
    cin >> n;
    int m = n * (n - 1) / 2;
    far = 0;
    for (int i = 0; i < m; i++) {
        int d;
        cin >> d;
        cnt[d]++;
        far = max(far, d);
    }

    pts.push_back(0);
    if (n >= 2) {
        cnt[far]--;            // 0 和 far 之間的距離
        pts.push_back(far);
    }
    search();

    sort(answers.begin(), answers.end());   // vector 之間的比較就是字典序
    const vector<int>& smallest = answers.front();
    const vector<int>& largest = answers.back();
    for (int i = 0; i < n; i++) cout << smallest[i] << (i + 1 < n ? " " : "\n");
    for (int i = 0; i < n; i++) cout << largest[i] << (i + 1 < n ? " " : "\n");
    return 0;
}
