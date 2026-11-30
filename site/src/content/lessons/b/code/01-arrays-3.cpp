#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int cnt[7] = {};                       // cnt[1] 到 cnt[6]，全部從 0 開始
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        cnt[x]++;                          // 點數 x 出現的次數加 1
    }
    int mode = 1;
    for (int face = 1; face <= 6; face++) {
        cout << face << " 點：" << cnt[face] << " 次\n";
        if (cnt[face] > cnt[mode]) mode = face;
    }
    cout << "最常出現的是 " << mode << " 點\n";
    return 0;
}
