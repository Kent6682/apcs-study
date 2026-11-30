#include <iostream>
#include <queue>
using namespace std;

int main() {
    // 想用最少的費用合併，結果費用比較高
    int n;
    cin >> n;
    priority_queue<long long> pq;              // 預設是最大的先出來
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        pq.push(x);
    }
    long long cost = 0;
    while (pq.size() > 1) {
        long long a = pq.top();
        pq.pop();
        long long b = pq.top();
        pq.pop();
        cost += a + b;
        pq.push(a + b);
    }
    cout << "總費用 " << cost << "\n";
    return 0;
}
