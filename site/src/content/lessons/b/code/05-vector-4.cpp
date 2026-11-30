#include <iostream>
#include <vector>
using namespace std;

int main() {
    // 想存下 n 個數，結果前面多了 n 個 0
    int n;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        v.push_back(x);
    }
    cout << v.size() << "\n";
    for (int x : v) cout << x << " ";
    cout << "\n";
    return 0;
}
