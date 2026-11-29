#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    int X, Y, Z, A, B, S;
    cin >> X >> Y >> Z >> A >> B >> S;

    // day[i][d]：第 i 位選手第 d 天的日積分
    vector<vector<int>> day(n, vector<int>(k));
    for (int i = 0; i < n; i++) {
        for (int d = 0; d < k; d++) {
            int walk, run, bike;
            cin >> walk >> run >> bike;
            // 整數除法會自動捨去不滿 10 分鐘的部分
            day[i][d] = walk / 10 * X + run / 10 * Y + bike / 10 * Z;
        }
    }

    vector<int> total(n, 0);
    for (int d = 0; d < k; d++) {
        int hi = 0, lo = 0;   // 這一天日積分最高、最低的選手
        for (int i = 0; i < n; i++) {
            total[i] += day[i][d];
            if (day[i][d] > day[hi][d]) hi = i;
            if (day[i][d] < day[lo][d]) lo = i;
            if (d > 0 && day[i][d] > day[i][d - 1]) total[i] += S;   // 比自己前一天進步
        }
        total[hi] += A;
        total[lo] -= B;
    }

    int best = 0;
    for (int i = 1; i < n; i++)
        if (total[i] > total[best]) best = i;
    cout << best + 1 << " " << total[best] << "\n";
    return 0;
}
