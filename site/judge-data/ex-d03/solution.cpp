#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int R, C, q;
    cin >> R >> C >> q;
    vector<vector<long long>> S(R + 1, vector<long long>(C + 1, 0));
    for (int r = 1; r <= R; r++) {
        for (int c = 1; c <= C; c++) {
            long long x;
            cin >> x;
            S[r][c] = x + S[r - 1][c] + S[r][c - 1] - S[r - 1][c - 1];
        }
    }
    for (int k = 0; k < q; k++) {
        int r1, c1, r2, c2;
        cin >> r1 >> c1 >> r2 >> c2;
        cout << S[r2][c2] - S[r1 - 1][c2] - S[r2][c1 - 1] + S[r1 - 1][c1 - 1] << "\n";
    }
    return 0;
}
