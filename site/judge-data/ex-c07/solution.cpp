#include <iostream>
using namespace std;

int main() {
    int n;
    long long S;
    cin >> n >> S;
    long long a[20];
    for (int i = 0; i < n; i++) cin >> a[i];
    long long count = 0;
    for (int mask = 1; mask < (1 << n); mask++) {
        long long sum = 0;
        for (int i = 0; i < n; i++) {
            if (mask & (1 << i)) sum += a[i];
        }
        if (sum == S) count++;
    }
    cout << count << "\n";
    return 0;
}
