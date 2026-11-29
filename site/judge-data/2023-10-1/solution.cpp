#include <iostream>
using namespace std;

int main() {
    int x, n;
    cin >> x >> n;

    int leftCount = 0, rightCount = 0;   // 左邊、右邊各有幾個食物
    int leftFar = x, rightFar = x;       // 左邊最遠、右邊最遠的食物位置
    for (int i = 0; i < n; i++) {
        int food;
        cin >> food;
        if (food < x) {
            leftCount++;
            if (food < leftFar) leftFar = food;
        } else {
            rightCount++;
            if (food > rightFar) rightFar = food;
        }
    }

    // n 是奇數，兩邊的數量不會一樣多
    if (leftCount > rightCount) cout << leftCount << " " << leftFar << "\n";
    else cout << rightCount << " " << rightFar << "\n";
    return 0;
}
