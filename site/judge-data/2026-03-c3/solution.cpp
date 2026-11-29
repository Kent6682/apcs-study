#include <iostream>
#include <vector>
using namespace std;

int n, m, r, k;
long long t;
vector<int> skill;       // skill[i]：第 i 位學生擅長的項目
vector<int> chosen;      // 目前選了哪些學生
bool usedSkill[10];      // 這個項目是不是已經有人負責
int perClass[18];        // 每一班目前選了幾個人
long long counter = 0;   // 已經數到第幾組
bool done = false;

// 接下來只能選編號 >= from 的學生
void dfs(int from) {
    if (done) return;
    if ((int)chosen.size() == k) {
        counter++;
        if (counter == t) {
            for (int i = 0; i < k; i++) {
                if (i > 0) cout << " ";
                cout << chosen[i];
            }
            cout << "\n";
            done = true;
        }
        return;
    }
    int total = m * r;
    // 剩下的學生不夠湊滿 k 個人就不用試了
    for (int i = from; i <= total - (k - (int)chosen.size()) + 1; i++) {
        int c = (i - 1) / r;   // 第 i 位學生的班級（從 0 開始）
        if (usedSkill[skill[i]] || perClass[c] >= 2) continue;

        usedSkill[skill[i]] = true;
        perClass[c]++;
        chosen.push_back(i);
        dfs(i + 1);
        chosen.pop_back();
        perClass[c]--;
        usedSkill[skill[i]] = false;
        if (done) return;
    }
}

int main() {
    cin >> n >> m >> r >> k >> t;
    skill.resize(m * r + 1);
    for (int i = 1; i <= m * r; i++) cin >> skill[i];
    // 編號由小到大選，先找到的組合字典序就比較小，數到第 t 組就是答案
    dfs(1);
    return 0;
}
