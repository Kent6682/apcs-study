#include <iostream>
#include <vector>
using namespace std;

int main() {
    // 每次從最前面拿一個數出來加總，n 是 50 萬時就超過時間
    int n;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) v[i] = i + 1;
    long long sum = 0;
    while (!v.empty()) {
        sum += v.front();
        v.erase(v.begin());              // 刪掉第一個：後面的全部要往前搬一格
    }
    cout << sum << "\n";
    return 0;
}
