#include <iostream>
#include <string>
using namespace std;

int main() {
    int n;
    cin >> n;
    cin.ignore();                    // 丟掉 n 後面的換行
    for (int i = 0; i < n; i++) {
        string line;
        getline(cin, line);          // 讀一整行，包含空格
        cout << i + 1 << ": " << line << " (" << line.size() << ")\n";
    }
    return 0;
}
