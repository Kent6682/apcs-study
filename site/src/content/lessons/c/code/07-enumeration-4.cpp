#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    // 想列出 3 個數的所有排列（應該有 6 種），結果只印出 2 種
    vector<int> v = {3, 1, 2};
    int count = 0;
    do {
        for (int x : v) cout << x << " ";
        cout << "\n";
        count++;
    } while (next_permutation(v.begin(), v.end()));
    cout << "共 " << count << " 種\n";
    return 0;
}
