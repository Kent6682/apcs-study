#include <iostream>
#include <queue>
using namespace std;

int main() {
    int n;
    cin >> n;
    queue<int> q;
    for (int i = 1; i <= n; i++) q.push(i);    // 1 號排在最前面
    cout << "丟掉：";
    while (q.size() > 1) {
        cout << q.front() << " ";               // 最前面的丟掉
        q.pop();
        q.push(q.front());                      // 下一張移到最後面
        q.pop();
    }
    cout << "\n剩下：" << q.front() << "\n";
    return 0;
}
