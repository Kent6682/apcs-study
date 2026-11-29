#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<pair<int, int>> fruit(n);   // (x, y)
    for (int i = 0; i < n; i++) cin >> fruit[i].first >> fruit[i].second;

    // 照 x 由小到大排，x 一樣的照 y 由小到大排。
    // 之後只要挑出一串「y 不變小」的果實，就一定可以照順序全部吃到
    sort(fruit.begin(), fruit.end());

    // tail[k]：挑了 k + 1 個果實的所有方法裡，最後一個果實的 y 最小是多少
    vector<int> tail;
    for (int i = 0; i < n; i++) {
        int y = fruit[i].second;
        // 找第一個「比 y 大」的位置：它前面的都不比 y 大，可以接在後面
        auto it = upper_bound(tail.begin(), tail.end(), y);
        if (it == tail.end()) tail.push_back(y);   // 可以接在目前最長的那一串後面
        else *it = y;                              // 讓這個長度的結尾變得更小
    }

    cout << tail.size() << "\n";
    return 0;
}
