#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    int px = 0, py = 0;   // 目前的位置，一開始在原點
    int facing = 0;       // 目前面對的方向：0 東、1 北、2 西、3 南（逆時針編號）
    int leftTurns = 0, rightTurns = 0, uTurns = 0;

    for (int i = 0; i < n; i++) {
        int x, y;
        cin >> x >> y;

        // 這一步是往哪個方向走
        int dir;
        if (x > px) dir = 0;
        else if (y > py) dir = 1;
        else if (x < px) dir = 2;
        else dir = 3;

        // 和原本面對的方向差幾個 90 度（逆時針）
        int turn = (dir - facing + 4) % 4;
        if (turn == 1) leftTurns++;
        else if (turn == 3) rightTurns++;
        else if (turn == 2) uTurns++;

        facing = dir;
        px = x;
        py = y;
    }

    cout << leftTurns << " " << rightTurns << " " << uTurns << "\n";
    return 0;
}
