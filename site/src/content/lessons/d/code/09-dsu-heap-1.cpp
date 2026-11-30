#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    priority_queue<int> big;                                  // 預設：最大的先出來
    priority_queue<int, vector<int>, greater<int>> small;     // 加上 greater：最小的先出來
    for (int x : {5, 1, 8, 3, 9, 2}) {
        big.push(x);
        small.push(x);
    }
    cout << "大的先：";
    while (!big.empty()) {
        cout << big.top() << " ";                             // 看目前最大的
        big.pop();                                            // 拿掉它
    }
    cout << "\n小的先：";
    while (!small.empty()) {
        cout << small.top() << " ";
        small.pop();
    }
    cout << "\n";
    return 0;
}
