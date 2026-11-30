#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    vector<string> w = {"pear", "fig", "banana", "kiwi", "apple", "date"};
    sort(w.begin(), w.end(), [](const string& a, const string& b) {
        if (a.size() != b.size()) return a.size() < b.size();   // 短的排前面
        return a < b;                                          // 一樣長就照字典順序
    });
    for (const string& s : w) cout << s << "\n";
    return 0;
}
