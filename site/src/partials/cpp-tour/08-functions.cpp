#include <bits/stdc++.h>
using namespace std;

void addOne(int x) { x++; }     // 拿到的是複本
void addOneRef(int& x) { x++; } // & 是參考：改的是呼叫的人那個變數

long long total(const vector<int>& v) { // 大陣列用 const & 傳，不會複製一份
    long long s = 0;
    for (int x : v) s += x;
    return s;
}

int main() {
    int a = 1;
    addOne(a);
    cout << a << '\n';
    addOneRef(a);
    cout << a << '\n';

    vector<int> v = {3, 1, 4, 1, 5};
    cout << total(v) << '\n';
}
