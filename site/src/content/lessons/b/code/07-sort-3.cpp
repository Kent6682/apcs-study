#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<pair<int, int>> v;
    for (int i = 0; i < n; i++) {
        int id, score;
        cin >> id >> score;
        v.push_back({-score, id});       // 分數取負號：由小到大排，就是分數由高到低
    }
    sort(v.begin(), v.end());            // 先比 first，一樣再比 second
    for (auto p : v) {
        cout << p.second << " " << -p.first << "\n";
    }
    return 0;
}
