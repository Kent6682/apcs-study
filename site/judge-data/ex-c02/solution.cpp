#include <iostream>
using namespace std;

void hanoi(int n, char from, char to, char via) {
    if (n == 0) return;
    hanoi(n - 1, from, via, to);
    cout << n << " " << from << " " << to << "\n";
    hanoi(n - 1, via, to, from);
}

int main() {
    int n;
    cin >> n;
    cout << (1 << n) - 1 << "\n";
    hanoi(n, 'A', 'C', 'B');
    return 0;
}
