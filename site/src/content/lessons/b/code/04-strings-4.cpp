#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "banana";
    cout << s.substr(1, 3) << "\n";        // 從第 1 個開始取 3 個字元
    cout << s.substr(3) << "\n";           // 從第 3 個取到最後
    cout << s.find("an") << "\n";          // 第一次出現的位置
    cout << s.find("an", 2) << "\n";       // 從第 2 個開始往後找
    if (s.find("xyz") == string::npos) {   // 找不到
        cout << "找不到 xyz\n";
    }
    int count = 0;                         // 數一數 'a' 出現幾次
    size_t p = s.find('a');
    while (p != string::npos) {
        count++;
        p = s.find('a', p + 1);            // 從下一個位置繼續找
    }
    cout << count << "\n";
    return 0;
}
