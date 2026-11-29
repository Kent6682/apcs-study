#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        int a, b, c, d;
        cin >> a >> b >> c >> d;
        int code = a * 1000 + b * 100 + c * 10 + d;   // 把四個數字併成一個四位數，比較好比
        if (code == 101) cout << "A";         // 0101
        else if (code == 111) cout << "B";    // 0111
        else if (code == 10) cout << "C";     // 0010
        else if (code == 1101) cout << "D";
        else if (code == 1000) cout << "E";
        else cout << "F";                     // 1100
    }
    cout << "\n";
    return 0;
}
