#include <cstdlib>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

// 一段指令執行完之後，只需要記住三件事
struct Part {
    int first;        // 這一段第一個到達的位置，-1 代表還沒有
    int last;         // 這一段最後停在的位置
    long long dist;   // 這一段內部移動的總距離
    int times;        // 這一段是迴圈的話，要重複幾次
};

// 把「從 first 走到 last、內部距離 dist」的一段，接到 part 的後面
void append(Part& part, int first, int last, long long dist) {
    if (part.first == -1) part.first = first;
    else part.dist += abs(first - part.last);   // 從上一個位置移到這一段的開頭
    part.dist += dist;
    part.last = last;
}

int main() {
    string s;
    cin >> s;

    vector<Part> parts;
    parts.push_back({10, 10, 0, 1});   // 最外層：指針一開始在 10

    for (size_t i = 0; i < s.size();) {
        if (s[i] == 'T') {
            int pos = (s[i + 1] - '0') * 10 + (s[i + 2] - '0');
            append(parts.back(), pos, pos, 0);
            i += 3;
        } else if (s[i] == 'L') {
            parts.push_back({-1, -1, 0, s[i + 1] - '0'});   // 開始一個新的迴圈
            i += 2;
        } else {   // 'E'：迴圈結束，把它算成一段，接回外面那一層
            Part loop = parts.back();
            parts.pop_back();
            // 重複 times 次：內部距離 times 次，加上每次從結尾回到開頭的距離
            long long total = loop.dist * loop.times
                            + (long long)(loop.times - 1) * abs(loop.last - loop.first);
            append(parts.back(), loop.first, loop.last, total);
            i += 1;
        }
    }

    cout << parts[0].dist << "\n";
    return 0;
}
