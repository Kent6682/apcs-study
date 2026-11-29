#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    int eggs = 0, flour = 0;   // 全部甜點總共需要幾顆蛋、幾克麵粉
    for (int i = 0; i < n; i++) {
        int x, y;
        cin >> x >> y;
        eggs += x;
        flour += y;
    }

    int a, m, b, p;
    cin >> a >> m >> b >> p;

    // 不能零買：需要的量除以每盒（袋）的量，有餘數就要多買一份。
    // (eggs + a - 1) / a 就是「除完無條件進位」。
    int boxes = (eggs + a - 1) / a;
    int bags = (flour + b - 1) / b;

    cout << boxes * m + bags * p << "\n";
    return 0;
}
