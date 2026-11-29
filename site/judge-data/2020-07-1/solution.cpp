#include <iostream>
using namespace std;

int main() {
    int a, b, n;
    cin >> a >> b;
    cin >> n;

    int both = 0;
    for (int i = 0; i < n; i++) {
        int inCart[101] = {0};   // 這位客人的購物車裡，每種商品目前有幾個
        int x;
        while (cin >> x && x != 0) {
            if (x > 0) inCart[x]++;     // 放進去
            else inCart[-x]--;          // 拿出來
        }
        // 放進去的次數比拿出來多，才算有買
        if (inCart[a] > 0 && inCart[b] > 0) both++;
    }

    cout << both << "\n";
    return 0;
}
