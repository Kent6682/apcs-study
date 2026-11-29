#include <iostream>
#include <string>
using namespace std;

int main() {
    int n;
    cin >> n;

    for (int k = 0; k < n; k++) {
        int a[8], b[8];   // 第一句和第二句，索引 1 到 7 對應第一個字到第七個字
        for (int i = 1; i <= 7; i++) cin >> a[i];
        for (int i = 1; i <= 7; i++) cin >> b[i];

        string broken;

        // A：每一句的第二、四個字要不同，第二、六個字要相同
        bool okA = a[2] != a[4] && a[2] == a[6] && b[2] != b[4] && b[2] == b[6];
        if (!okA) broken += 'A';

        // B：第一句最後一個字是仄（1），第二句最後一個字是平（0）
        bool okB = a[7] == 1 && b[7] == 0;
        if (!okB) broken += 'B';

        // C：兩句的第二、四、六個字都要不同
        bool okC = a[2] != b[2] && a[4] != b[4] && a[6] != b[6];
        if (!okC) broken += 'C';

        if (broken.empty()) cout << "None\n";
        else cout << broken << "\n";
    }
    return 0;
}
