#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> pos, neg;                  // 一開始都是空的
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if (x > 0) pos.push_back(x);       // 接在最後面，長度加 1
        else if (x < 0) neg.push_back(x);
    }
    cout << "正數 " << pos.size() << " 個：";
    for (int x : pos) cout << x << " ";    // 依序拿出每一個
    cout << "\n";
    cout << "負數 " << neg.size() << " 個：";
    for (int x : neg) cout << x << " ";
    cout << "\n";
    return 0;
}
