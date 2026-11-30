#include <iostream>
#include <string>
using namespace std;

int main() {
    // 想讀進年齡和一整行的名字，結果名字是空的
    int age;
    string name;
    cin >> age;
    getline(cin, name);
    cout << "年齡 " << age << "，名字「" << name << "」\n";
    return 0;
}
