#include <iostream>
using namespace std;

int main() {
    int homeWins = 0;   // 主隊贏了幾場
    for (int game = 0; game < 2; game++) {
        int home = 0, away = 0, x;
        for (int i = 0; i < 4; i++) {   // 主隊四節的分數
            cin >> x;
            home += x;
        }
        for (int i = 0; i < 4; i++) {   // 客隊四節的分數
            cin >> x;
            away += x;
        }
        cout << home << ":" << away << "\n";
        if (home > away) homeWins++;
    }

    if (homeWins == 2) cout << "Win\n";
    else if (homeWins == 0) cout << "Lose\n";
    else cout << "Tie\n";
    return 0;
}
