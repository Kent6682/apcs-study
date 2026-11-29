#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

int n;
vector<int> s, d, t;

// 照 order 的順序做，而且相鄰兩件之間至少休息 gap，做得完嗎？
// 每一件都盡量早開始，後面的工作才有最多的時間。
bool feasible(const vector<int>& order, int gap) {
    int freeAt = 0;   // 印表機最早什麼時候可以開始下一件
    for (int i = 0; i < n; i++) {
        int job = order[i];
        int start = max(s[job], freeAt);
        int finish = start + t[job];
        if (finish > d[job]) return false;
        freeAt = finish + gap;
    }
    return true;
}

int main() {
    cin >> n;
    s.resize(n);
    d.resize(n);
    t.resize(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> d[i] >> t[i];

    vector<int> order(n);
    iota(order.begin(), order.end(), 0);   // 0, 1, ..., n - 1

    int best = 0;
    do {
        // 這個順序如果連「不休息」都排不進去，就不用看了
        if (!feasible(order, 0)) continue;
        // 休息時間越長越難排，所以可以二分搜最大的 gap
        int lo = 0, hi = 1000;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (feasible(order, mid)) lo = mid;
            else hi = mid - 1;
        }
        best = max(best, lo);
    } while (next_permutation(order.begin(), order.end()));

    cout << best << "\n";
    return 0;
}
