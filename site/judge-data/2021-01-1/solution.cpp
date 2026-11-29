#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n, d;
    cin >> n >> d;

    int bought = 0, cost = 0;
    for (int i = 0; i < n; i++) {
        int a, b, c;
        cin >> a >> b >> c;
        int highest = max(a, max(b, c));
        int lowest = min(a, min(b, c));
        if (highest - lowest >= d) {   // 波動夠大，買
            bought++;
            cost += (a + b + c) / 3;   // 題目保證平均是整數
        }
    }

    cout << bought << " " << cost << "\n";
    return 0;
}
