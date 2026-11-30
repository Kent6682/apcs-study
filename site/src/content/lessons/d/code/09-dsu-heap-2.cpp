#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    int n;
    cin >> n;
    priority_queue<long long, vector<long long>, greater<long long>> pq;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        pq.push(x);
    }
    long long cost = 0;
    while (pq.size() > 1) {
        long long a = pq.top();                    // 最小的一堆
        pq.pop();
        long long b = pq.top();                    // 第二小的一堆
        pq.pop();
        cost += a + b;                             // 合併的費用是兩堆的重量和
        cout << a << " + " << b << " = " << a + b << "\n";
        pq.push(a + b);                            // 合併後的一堆放回去
    }
    cout << "總費用 " << cost << "\n";
    return 0;
}
