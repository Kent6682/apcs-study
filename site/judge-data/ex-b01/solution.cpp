#include <iostream>
using namespace std;

int a[1000];

int main() {
    int n, k;
    cin >> n >> k;
    for (int i = 0; i < n; i++) cin >> a[i];
    int best = -1, start = 0;
    for (int i = 0; i + k <= n; i++) {
        int sum = 0;
        for (int j = i; j < i + k; j++) sum += a[j];
        if (sum > best) {
            best = sum;
            start = i;
        }
    }
    cout << best << " " << start + 1 << "\n";
    return 0;
}
