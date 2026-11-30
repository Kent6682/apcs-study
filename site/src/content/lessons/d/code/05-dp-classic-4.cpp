#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> tails;                     // tails[k]：長度 k + 1 的遞增子序列裡，最小的結尾
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);   // 比每個結尾都大：可以接出更長的
        else *it = x;                                // 換成更小的結尾，以後比較好接
        cout << x << "：";
        for (int t : tails) cout << t << " ";
        cout << "\n";
    }
    cout << "最長是 " << tails.size() << "\n";
    return 0;
}
