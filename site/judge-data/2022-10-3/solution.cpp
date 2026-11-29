#include <cstdlib>
#include <iostream>
using namespace std;

long long total = 0;   // 相鄰石室編號差的總和

// 讀進一個石室（或一條死路），parent 是上一個石室的編號，0 代表沒有上一個石室
void explore(int parent) {
    int id;
    cin >> id;
    if (id == 0) return;                       // 死路
    if (parent != 0) total += abs(id - parent);
    int branches = (id % 2 == 0) ? 2 : 3;      // 偶數兩條分支，奇數三條
    for (int i = 0; i < branches; i++) explore(id);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    explore(0);
    cout << total << "\n";
    return 0;
}
