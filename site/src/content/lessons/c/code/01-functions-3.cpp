#include <iostream>
#include <vector>
using namespace std;

long long sumOf(const vector<int>& v) {    // const &：不複製，也保證不會改到
    long long s = 0;
    for (int x : v) s += x;
    return s;
}

void doubleAll(vector<int>& v) {           // &：直接改原本的 vector
    for (int& x : v) x *= 2;
}

int main() {
    vector<int> v = {3, 1, 4, 1, 5};
    cout << sumOf(v) << "\n";
    doubleAll(v);
    for (int x : v) cout << x << " ";
    cout << "\n";
    cout << sumOf(v) << "\n";
    return 0;
}
