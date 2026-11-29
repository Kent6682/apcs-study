#include <iostream>
using namespace std;

int main() {
    int people, seats;
    cin >> people >> seats;                           // 有幾個人、每台車坐幾個人
    cout << people / seats << "\n";                   // 坐滿的車有幾台
    cout << (people + seats - 1) / seats << "\n";     // 一共需要幾台車
    return 0;
}
