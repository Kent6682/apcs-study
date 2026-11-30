#include <iostream>
#include <string>
using namespace std;

int main() {
    string w, longest;
    int count = 0;
    while (cin >> w) {               // 一次讀一個字，讀到輸入結束為止
        count++;
        if (w.size() > longest.size()) longest = w;
    }
    cout << count << " 個字，最長的是 " << longest << "\n";
    return 0;
}
