#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    sort(a.begin(), a.end());
    sort(b.begin(), b.end());
    int i = 0, happy = 0;
    for (int j = 0; j < m && i < n; j++) {
        if (b[j] >= a[i]) {
            happy++;
            i++;
        }
    }
    cout << happy << "\n";
    return 0;
}
