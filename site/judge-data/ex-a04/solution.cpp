#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int pass = 0, best = 0;
    for (int i = 0; i < n; i++) {
        int s;
        cin >> s;
        if (s >= 60) pass++;
        if (s > best) best = s;
    }
    cout << pass << "\n" << best << "\n";
    return 0;
}
