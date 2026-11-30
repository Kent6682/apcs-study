#include <iostream>
#include <map>
using namespace std;

int main() {
    int n;
    long long k;
    cin >> n >> k;
    map<long long, int> seen;                      // 每個前綴和出現過幾次
    seen[0] = 1;                                   // 什麼都不加的前綴和是 0
    long long P = 0, count = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        P += x;
        count += seen[P - k];                      // 前面有幾個前綴和剛好是 P - k
        seen[P]++;
    }
    cout << count << "\n";
    return 0;
}
