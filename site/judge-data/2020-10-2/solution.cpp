#include <iostream>
#include <vector>
using namespace std;

int main() {
    int rows, cols, k, m;
    cin >> rows >> cols >> k >> m;
    vector<vector<int>> people(rows, vector<int>(cols));
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++) cin >> people[i][j];

    const int dr[4] = {-1, 1, 0, 0};
    const int dc[4] = {0, 0, -1, 1};

    for (int day = 0; day < m; day++) {
        // 每個城市搬出去多少人，都是用「今天一開始」的人數算的，
        // 所以先把變化量記在另一個陣列，全部算完再一次加回去
        vector<vector<int>> change(rows, vector<int>(cols, 0));
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                if (people[i][j] == -1) continue;
                int moving = people[i][j] / k;   // 往每個相鄰城市搬的人數
                for (int d = 0; d < 4; d++) {
                    int r = i + dr[d], c = j + dc[d];
                    if (r < 0 || r >= rows || c < 0 || c >= cols) continue;
                    if (people[r][c] == -1) continue;   // 那裡不是城市
                    change[i][j] -= moving;
                    change[r][c] += moving;
                }
            }
        }
        for (int i = 0; i < rows; i++)
            for (int j = 0; j < cols; j++)
                if (people[i][j] != -1) people[i][j] += change[i][j];
    }

    int smallest = -1, largest = -1;
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (people[i][j] == -1) continue;
            if (smallest == -1 || people[i][j] < smallest) smallest = people[i][j];
            if (largest == -1 || people[i][j] > largest) largest = people[i][j];
        }
    }
    cout << smallest << "\n" << largest << "\n";
    return 0;
}
