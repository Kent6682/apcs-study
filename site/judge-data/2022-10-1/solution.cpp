#include <cstdlib>
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    int px, py;   // 上一站的座標
    cin >> px >> py;

    int longest = -1, shortest = -1;   // -1 代表還沒有算過任何一段
    for (int i = 1; i < n; i++) {
        int x, y;
        cin >> x >> y;
        int time = abs(x - px) + abs(y - py);   // 這一站和上一站的曼哈頓距離
        if (longest == -1 || time > longest) longest = time;
        if (shortest == -1 || time < shortest) shortest = time;
        px = x;
        py = y;
    }

    cout << longest << " " << shortest << "\n";
    return 0;
}
