#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

// 一張清單：（總和, 有幾種切法），依總和由小到大排好，總和不重複
typedef vector<pair<int, int>> List;

string s;
long long k;

// s[l..r) 當成一個數字的值。超過 k 就回傳 k + 1，不再往下算。
long long value(int l, int r) {
    long long v = 0;
    for (int i = l; i < r; i++) {
        v = v * 10 + (s[i] - '0');
        if (v > k) return k + 1;
    }
    return v;
}

// 排序，再把總和相同的項目併成一筆
void tidy(List& a) {
    sort(a.begin(), a.end());
    size_t m = 0;
    for (size_t i = 0; i < a.size(); i++) {
        if (m > 0 && a[m - 1].first == a[i].first) a[m - 1].second += a[i].second;
        else a[m++] = a[i];
    }
    a.resize(m);
}

int main() {
    cin >> s >> k;
    int n = s.size(), mid = n / 2;

    // pre[i]：只看前 i 個字元，所有切法的總和（超過 k 的不留）
    vector<List> pre(mid + 1);
    pre[0].push_back({0, 1});
    for (int i = 1; i <= mid; i++) {
        for (int j = 0; j < i; j++) {
            long long v = value(j, i);   // 最後一段是 s[j..i)
            if (v > k) continue;
            for (auto& p : pre[j])
                if (p.first + v <= k) pre[i].push_back({(int)(p.first + v), p.second});
        }
        tidy(pre[i]);
    }

    // suf[i]：只看第 i 個字元到結尾，所有切法的總和
    vector<List> suf(n + 1);
    suf[n].push_back({0, 1});
    for (int i = n - 1; i >= mid; i--) {
        for (int j = i + 1; j <= n; j++) {
            long long v = value(i, j);   // 第一段是 s[i..j)
            if (v > k) continue;
            for (auto& p : suf[j])
                if (p.first + v <= k) suf[i].push_back({(int)(p.first + v), p.second});
        }
        tidy(suf[i]);
    }

    long long best = -1, ways = 0;

    // 左邊的總和從 a 挑，右邊的總和從 b 挑，中間那一段的值是 v。
    // a 由小到大走，b 的指標只會往左退，所以兩張清單各走一遍就夠了。
    auto combine = [&](const List& a, const List& b, long long v) {
        if (v > k) return;
        int j = (int)b.size() - 1;
        for (auto& p : a) {
            while (j >= 0 && p.first + b[j].first + v > k) j--;
            if (j < 0) break;
            long long total = p.first + b[j].first + v;
            long long count = (long long)p.second * b[j].second;
            if (total > best) {
                best = total;
                ways = count;
            } else if (total == best) {
                ways += count;
            }
        }
    };

    // 情況一：正中間有加號，左右兩半互不相干
    combine(pre[mid], suf[mid], 0);
    // 情況二：正中間沒有加號，有一段 s[l..r) 跨過中間
    for (int l = 0; l < mid; l++)
        for (int r = mid + 1; r <= n; r++) combine(pre[l], suf[r], value(l, r));

    cout << best << " " << ways << "\n";
    return 0;
}
