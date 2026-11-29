#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    int score[20];
    for (int i = 0; i < n; i++) cin >> score[i];
    sort(score, score + n);

    for (int i = 0; i < n; i++) {
        if (i > 0) cout << " ";
        cout << score[i];
    }
    cout << "\n";

    // 排好之後，不及格的都在前面、及格的都在後面
    int highestFail = -1, lowestPass = -1;
    for (int i = 0; i < n; i++) {
        if (score[i] < 60) highestFail = score[i];               // 越後面越高，最後留下的就是最高的
        else if (lowestPass == -1) lowestPass = score[i];        // 第一個及格的就是最低的
    }

    if (highestFail == -1) cout << "best case\n";
    else cout << highestFail << "\n";

    if (lowestPass == -1) cout << "worst case\n";
    else cout << lowestPass << "\n";
    return 0;
}
