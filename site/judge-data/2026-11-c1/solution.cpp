#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> team(n);
    vector<int> alive(k + 1, 0);   // alive[t]：第 t 隊還有幾支火把亮著
    for (int i = 0; i < n; i++) {
        cin >> team[i];
        alive[team[i]]++;
    }

    int teamsLeft = 0;             // 還有火把亮著的隊伍數
    for (int t = 1; t <= k; t++)
        if (alive[t] > 0) teamsLeft++;

    vector<bool> lit(n, true);
    int actor = 0;                 // 拿滅火器的人（編號從 0 開始）
    int out = 0;                   // 熄滅了幾支

    while (teamsLeft > 1) {
        // 從行動者的下一位開始，找第一個火把亮著、而且不同隊的人
        int j = (actor + 1) % n;
        while (!lit[j] || team[j] == team[actor]) j = (j + 1) % n;
        lit[j] = false;
        out++;
        alive[team[j]]--;
        if (alive[team[j]] == 0) teamsLeft--;
        if (teamsLeft == 1) break;

        // 同樣從行動者的下一位開始，把滅火器交給第一個火把亮著的人
        j = (actor + 1) % n;
        while (!lit[j]) j = (j + 1) % n;
        actor = j;
    }

    // 行動者的火把一定亮著，所以他的隊伍就是剩下的那一隊
    cout << out << " " << team[actor] << "\n";
    return 0;
}
