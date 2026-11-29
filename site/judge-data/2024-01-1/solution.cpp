#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    // 記住目前能力值最大和第二大的角色
    int best = -1, bestA = 0, bestD = 0;
    int second = -1, secondA = 0, secondD = 0;
    for (int i = 0; i < n; i++) {
        int a, d;
        cin >> a >> d;
        int power = a * a + d * d;

        if (power > best) {
            // 新的第一名出現，原本的第一名退到第二名
            second = best;
            secondA = bestA;
            secondD = bestD;
            best = power;
            bestA = a;
            bestD = d;
        } else if (power > second) {
            // 比第一名小，但比第二名大
            second = power;
            secondA = a;
            secondD = d;
        }
    }

    cout << secondA << " " << secondD << "\n";
    return 0;
}
