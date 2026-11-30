#include <iostream>
using namespace std;

int a[1001], cnt[1001];

int main() {
    int n, m;
    cin >> n >> m;
    for (int i = 1; i <= n; i++) cin >> a[i];
    int h = 1;
    cnt[1] = 1;
    for (int k = 0; k < m; k++) {
        int next = (h - 1 + a[h]) % n + 1;
        a[h]++;
        h = next;
        cnt[h]++;
    }
    int best = 1;
    for (int i = 2; i <= n; i++)
        if (cnt[i] > cnt[best]) best = i;
    cout << h << "\n" << best << " " << cnt[best] << "\n";
    return 0;
}
