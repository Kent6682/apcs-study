#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int a[1000];
    for (int i = 0; i < n; i++) cin >> a[i];

    int best = a[0];                       // 第一次走訪：找出最大值
    for (int i = 1; i < n; i++) {
        if (a[i] > best) best = a[i];
    }

    cout << "最大值 " << best << "\n";
    cout << "位置";                         // 第二次走訪：印出所有等於最大值的位置
    for (int i = 0; i < n; i++) {
        if (a[i] == best) cout << " " << i + 1;
    }
    cout << "\n";
    return 0;
}
