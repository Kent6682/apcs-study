#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Item {
    long long w, f;
};

// a 應該放在 b 的上面嗎？
bool above(const Item& a, const Item& b) {
    return a.w * b.f < b.w * a.f;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<Item> items(n);
    for (auto& it : items) cin >> it.w;
    for (auto& it : items) cin >> it.f;

    sort(items.begin(), items.end(), above);   // 排好之後，前面的在上面

    long long energy = 0;
    long long weightAbove = 0;   // 目前這個物品上面的總重量
    for (const Item& it : items) {
        energy += weightAbove * it.f;
        weightAbove += it.w;
    }

    cout << energy << "\n";
    return 0;
}
