#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<long long> power(n + 1), wit(n + 1);   // 戰力、應變力，用編號當索引
    for (int i = 1; i <= n; i++) cin >> power[i];
    for (int i = 1; i <= n; i++) cin >> wit[i];
    vector<int> order(n);                          // 目前的排列順序
    for (int i = 0; i < n; i++) cin >> order[i];
    vector<int> losses(n + 1, 0);                  // 每個人輸了幾次

    while (order.size() > 1) {
        vector<int> winners, losers;
        size_t i = 0;
        for (; i + 1 < order.size(); i += 2) {
            int first = order[i], second = order[i + 1];
            long long a = power[first], b = wit[first];
            long long c = power[second], e = wit[second];

            int win, lose;
            if (a * b >= c * e) {
                win = first;
                lose = second;
                power[first] = a + c * e / (2 * b);
                wit[first] = b + c * e / (2 * a);
                power[second] = c + c / 2;
                wit[second] = e + e / 2;
            } else {
                win = second;
                lose = first;
                power[second] = c + a * b / (2 * e);
                wit[second] = e + a * b / (2 * c);
                power[first] = a + a / 2;
                wit[first] = b + b / 2;
            }

            winners.push_back(win);
            losses[lose]++;
            if (losses[lose] < m) losers.push_back(lose);   // 輸滿 m 次就淘汰
        }
        // 人數是奇數時，最後一個人沒有對手，直接晉級
        if (i < order.size()) winners.push_back(order[i]);

        // 勝利組在前、失敗組在後，各自保持原本的先後順序
        order = winners;
        order.insert(order.end(), losers.begin(), losers.end());
    }

    cout << order[0] << "\n";
    return 0;
}
