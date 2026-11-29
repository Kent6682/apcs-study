#include <iostream>
#include <vector>
using namespace std;

int n, k;
vector<int> h, w;

// 海報都貼在高度 x 的話，貼不貼得完
bool canPaste(int x) {
    int poster = 0;   // 下一張要貼的海報
    int run = 0;      // 目前連續有幾片夠高、還沒被用掉的木板
    for (int i = 0; i < n && poster < k; i++) {
        if (h[i] >= x) run++;
        else run = 0;
        if (run == w[poster]) {   // 夠寬了，馬上貼：越早貼完，留給後面的空間越多
            poster++;
            run = 0;
        }
    }
    return poster == k;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cin >> n >> k;
    h.resize(n);
    w.resize(k);
    for (int i = 0; i < n; i++) cin >> h[i];
    for (int i = 0; i < k; i++) cin >> w[i];

    // 二分搜：找貼得完的最大高度。高度 1 一定貼得完
    int lo = 1, hi = 1000000000;
    while (lo < hi) {
        int mid = lo + (hi - lo + 1) / 2;
        if (canPaste(mid)) lo = mid;
        else hi = mid - 1;
    }

    cout << lo << "\n";
    return 0;
}
