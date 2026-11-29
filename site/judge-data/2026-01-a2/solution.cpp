#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    int tired = 0, gain = 0;   // 疲勞度、學習成效
    for (int i = 0; i < n; i++) {
        int act;
        cin >> act;

        if (act == 1) { tired += 25; gain += 10; }
        else if (act == 2) { tired += 10; gain += 20; }
        else if (act == 3) { tired += 5; gain += 15; }
        else if (act == 4) { tired += 4; gain += 20; }
        else if (act == 5) { tired -= 10; gain -= 15; }
        else if (act == 6) { tired -= 35; gain = 0; }
        else { tired = 0; gain = gain * 9 / 10; }   // 打 9 折，整數除法會捨去小數

        if (tired < 0) tired = 0;   // 疲勞度不會是負的
        if (tired > 100) {          // 太累了，請假休息，兩個都歸零
            tired = 0;
            gain = 0;
        }
    }

    cout << gain << "\n";
    return 0;
}
