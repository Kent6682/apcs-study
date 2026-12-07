#include <bits/stdc++.h>
using namespace std;

int main() {
    int seed;
    cin >> seed; // 每一輪會給不同的 seed
    mt19937 rng(seed);
    auto rnd = [&](int lo, int hi) { return uniform_int_distribution<int>(lo, hi)(rng); };

    int n = rnd(1, 6); // n 先用很小的範圍，找到的反例才看得懂
    cout << n << '\n';
    for (int i = 0; i < n; i++) cout << rnd(-9, 9) << (i + 1 < n ? ' ' : '\n');
}
