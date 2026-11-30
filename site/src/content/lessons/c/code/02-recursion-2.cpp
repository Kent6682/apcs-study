#include <iostream>
using namespace std;

int f(int n, int depth) {
    for (int i = 0; i < depth; i++) cout << "    ";     // 越深的呼叫縮排越多
    cout << "f(" << n << ")\n";
    if (n <= 1) return n;
    return f(n - 1, depth + 1) + f(n - 2, depth + 1);
}

int main() {
    int n;
    cin >> n;
    int result = f(n, 0);
    cout << "結果是 " << result << "\n";
    return 0;
}
