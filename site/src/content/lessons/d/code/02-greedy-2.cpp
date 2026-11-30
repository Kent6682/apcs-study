#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

long long totalWait(const vector<int>& t) {   // 每個人要等前面所有人辦完
    long long wait = 0, total = 0;
    for (int x : t) {
        total += wait;
        wait += x;
    }
    return total;
}

int main() {
    int n;
    cin >> n;
    vector<int> t(n);
    for (int& x : t) cin >> x;
    cout << "照原本的順序：" << totalWait(t) << "\n";
    sort(t.begin(), t.end());                   // 辦得快的先辦
    cout << "快的先辦：" << totalWait(t) << "\n";
    return 0;
}
