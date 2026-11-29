#include <iostream>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;

    int chosen[20];   // 每一群選出來的數字（那一群裡最大的）
    int sum = 0;
    for (int i = 0; i < n; i++) {
        int best = 0;
        for (int j = 0; j < m; j++) {
            int x;
            cin >> x;
            if (x > best) best = x;
        }
        chosen[i] = best;
        sum += best;
    }

    cout << sum << "\n";

    bool any = false;   // 印過數字了嗎
    for (int i = 0; i < n; i++) {
        if (sum % chosen[i] == 0) {
            if (any) cout << " ";
            cout << chosen[i];
            any = true;
        }
    }
    if (!any) cout << -1;
    cout << "\n";
    return 0;
}
