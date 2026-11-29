#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> friendOf(n);
    for (auto& v : friendOf) cin >> v;

    vector<bool> seen(n, false);   // 這個人已經算進某個小群體了嗎
    int groups = 0;
    for (int start = 0; start < n; start++) {
        if (seen[start]) continue;
        groups++;                  // 還沒看過的人：一個新的小群體
        int x = start;
        while (!seen[x]) {         // 順著好友一直走，繞一圈回來為止
            seen[x] = true;
            x = friendOf[x];
        }
    }

    cout << groups << "\n";
    return 0;
}
